/**
 * Wrapper localStorage dengan prefix `t4j:`.
 * Hanya untuk data NON-sensitif: preferensi tahap kehidupan, status timer saat ini,
 * preferensi notifikasi, dan centang tantangan. Tidak ada riwayat menstruasi,
 * tanggal, identitas, atau jawaban evaluasi yang disimpan.
 */
export const STORAGE_PREFIX = 't4j:';
export const STORAGE_EVENT = 't4j-storage';

export const STORAGE_KEYS = {
  lifeStage: 'life-stage',
  reminder: 'reminder',
  notifications: 'notifications-enabled',
  challenges: 'challenges',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

/** Penjelasan setiap kunci untuk halaman Privasi. */
export const STORAGE_DESCRIPTIONS: Record<StorageKey, string> = {
  'life-stage': 'Kategori konten yang kamu pilih (mis. "Pelajar"). Bukan tanggal lahir atau usia.',
  reminder:
    'Status pengingat saat ini: interval, waktu target berikutnya, dan apakah sedang dijeda. Tidak menyimpan riwayat penggantian.',
  'notifications-enabled': 'Apakah kamu memilih mengaktifkan notifikasi browser (ya/tidak).',
  challenges: 'Daftar tantangan yang kamu tandai sudah dicoba.',
};

function safeStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const probe = `${STORAGE_PREFIX}__probe`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null; // mode privat / penyimpanan diblokir
  }
}

export function isStorageAvailable(): boolean {
  return safeStorage() !== null;
}

function emit(key: string | null) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }));
}

export function readJSON<T>(key: StorageKey, fallback: T): T {
  const s = safeStorage();
  if (!s) return fallback;
  try {
    const raw = s.getItem(STORAGE_PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON<T>(key: StorageKey, value: T): boolean {
  const s = safeStorage();
  if (!s) return false;
  try {
    s.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    emit(key);
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key: StorageKey): void {
  const s = safeStorage();
  if (!s) return;
  s.removeItem(STORAGE_PREFIX + key);
  emit(key);
}

/** Daftar kunci t4j yang saat ini tersimpan (untuk halaman Privasi). */
export function listStoredKeys(): string[] {
  const s = safeStorage();
  if (!s) return [];
  const keys: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const k = s.key(i);
    if (k && k.startsWith(STORAGE_PREFIX)) keys.push(k.slice(STORAGE_PREFIX.length));
  }
  return keys.sort();
}

/** Menghapus SEMUA data milik website ini dari perangkat. */
export function clearAllData(): number {
  const s = safeStorage();
  if (!s) return 0;
  const keys = listStoredKeys();
  keys.forEach((k) => s.removeItem(STORAGE_PREFIX + k));
  emit(null);
  return keys.length;
}
