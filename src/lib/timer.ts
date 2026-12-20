/**
 * Logika pengingat murni (tanpa efek samping) berbasis timestamp absolut.
 * Karena target disimpan sebagai waktu epoch (ms), hitungan tetap akurat
 * walau halaman dimuat ulang, tab tidur, atau perangkat sempat terkunci.
 */
export type ReminderStatus = 'idle' | 'running' | 'paused';

export interface ReminderState {
  version: 1;
  status: ReminderStatus;
  /** Durasi interval dalam milidetik. */
  intervalMs: number;
  /** Epoch ms saat siklus saat ini dimulai (running/paused). */
  cycleStartedAt: number | null;
  /** Epoch ms target waktu ganti (hanya saat running). */
  dueAt: number | null;
  /** Sisa waktu dalam ms (hanya saat paused). */
  remainingMs: number | null;
  /** dueAt yang sudah dinotifikasi, agar notifikasi tidak berulang setelah reload. */
  notifiedFor: number | null;
}

export const HOUR = 60 * 60 * 1000;
export const MINUTE = 60 * 1000;

export interface IntervalOption {
  id: string;
  label: string;
  ms: number;
  hint: string;
  demo?: boolean;
}

export const INTERVAL_OPTIONS: IntervalOption[] = [
  { id: '4h', label: '4 jam', ms: 4 * HOUR, hint: 'Acuan kampanye (default)' },
  { id: '3h', label: '3 jam', ms: 3 * HOUR, hint: 'Saat aliran sedang–deras' },
  { id: '2h', label: '2 jam', ms: 2 * HOUR, hint: 'Saat aliran deras' },
  { id: 'demo', label: 'Demo 1 menit', ms: 1 * MINUTE, hint: 'Hanya untuk mencoba cara kerja', demo: true },
];

export const DEFAULT_INTERVAL_MS = 4 * HOUR;

export const initialReminderState: ReminderState = {
  version: 1,
  status: 'idle',
  intervalMs: DEFAULT_INTERVAL_MS,
  cycleStartedAt: null,
  dueAt: null,
  remainingMs: null,
  notifiedFor: null,
};

export function start(state: ReminderState, now: number, intervalMs = state.intervalMs): ReminderState {
  const ms = sanitizeInterval(intervalMs);
  return {
    ...state,
    status: 'running',
    intervalMs: ms,
    cycleStartedAt: now,
    dueAt: now + ms,
    remainingMs: null,
    notifiedFor: null,
  };
}

/** "Sudah Ganti" — mulai ulang siklus dari sekarang. */
export function markChanged(state: ReminderState, now: number): ReminderState {
  return start(state, now, state.intervalMs);
}

export function pause(state: ReminderState, now: number): ReminderState {
  if (state.status !== 'running' || state.dueAt === null) return state;
  return {
    ...state,
    status: 'paused',
    remainingMs: Math.max(0, state.dueAt - now),
    dueAt: null,
  };
}

export function resume(state: ReminderState, now: number): ReminderState {
  if (state.status !== 'paused' || state.remainingMs === null) return state;
  const dueAt = now + state.remainingMs;
  return {
    ...state,
    status: 'running',
    dueAt,
    cycleStartedAt: dueAt - state.intervalMs,
    remainingMs: null,
  };
}

export function stop(state: ReminderState): ReminderState {
  return { ...initialReminderState, intervalMs: state.intervalMs };
}

export function changeInterval(state: ReminderState, intervalMs: number): ReminderState {
  // Mengganti interval hanya saat idle agar tidak membingungkan.
  if (state.status !== 'idle') return state;
  return { ...state, intervalMs: sanitizeInterval(intervalMs) };
}

export function markNotified(state: ReminderState): ReminderState {
  return { ...state, notifiedFor: state.dueAt };
}

export function getRemainingMs(state: ReminderState, now: number): number {
  if (state.status === 'running' && state.dueAt !== null) return Math.max(0, state.dueAt - now);
  if (state.status === 'paused' && state.remainingMs !== null) return state.remainingMs;
  return state.intervalMs;
}

export function isDue(state: ReminderState, now: number): boolean {
  return state.status === 'running' && state.dueAt !== null && now >= state.dueAt;
}

/** Progres 0..1 dalam siklus saat ini. */
export function getProgress(state: ReminderState, now: number): number {
  if (state.status === 'idle') return 0;
  const remaining = getRemainingMs(state, now);
  return clamp(1 - remaining / state.intervalMs, 0, 1);
}

export function formatDuration(ms: number): string {
  const totalSec = Math.ceil(Math.max(0, ms) / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

/** Kalimat ramah untuk pembaca layar, mis. "3 jam 20 menit". */
export function formatDurationSpoken(ms: number): string {
  const totalMin = Math.ceil(Math.max(0, ms) / MINUTE);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h === 0 && m === 0) return 'kurang dari 1 menit';
  const parts: string[] = [];
  if (h) parts.push(`${h} jam`);
  if (m) parts.push(`${m} menit`);
  return parts.join(' ');
}

export function formatClock(epochMs: number): string {
  const d = new Date(epochMs);
  return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

/** Validasi data dari localStorage agar data rusak tidak membuat aplikasi error. */
export function parseReminderState(raw: unknown): ReminderState {
  if (!raw || typeof raw !== 'object') return initialReminderState;
  const r = raw as Partial<ReminderState>;
  const status: ReminderStatus =
    r.status === 'running' || r.status === 'paused' || r.status === 'idle' ? r.status : 'idle';
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
  const intervalMs = sanitizeInterval(num(r.intervalMs) ?? DEFAULT_INTERVAL_MS);
  const state: ReminderState = {
    version: 1,
    status,
    intervalMs,
    cycleStartedAt: num(r.cycleStartedAt),
    dueAt: num(r.dueAt),
    remainingMs: num(r.remainingMs),
    notifiedFor: num(r.notifiedFor),
  };
  if (status === 'running' && state.dueAt === null) return { ...initialReminderState, intervalMs };
  if (status === 'paused' && state.remainingMs === null) return { ...initialReminderState, intervalMs };
  return state;
}

function sanitizeInterval(ms: number): number {
  if (!Number.isFinite(ms)) return DEFAULT_INTERVAL_MS;
  return clamp(Math.round(ms), 30 * 1000, 12 * HOUR);
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
