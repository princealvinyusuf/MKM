import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { STORAGE_KEYS, isStorageAvailable } from '../lib/storage';
import { useLocalStorage } from '../hooks/useLocalStorage';
import * as T from '../lib/timer';
import {
  getNotificationSupport,
  requestNotificationPermission,
  showNotification,
  type NotifSupport,
} from '../lib/notifications';
import { campaign } from '../config/campaign';

interface ReminderContextValue {
  state: T.ReminderState;
  now: number;
  remainingMs: number;
  progress: number;
  due: boolean;
  storageOk: boolean;
  start: (intervalMs?: number) => void;
  changed: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  changeInterval: (ms: number) => void;
  notifEnabled: boolean;
  notifSupport: NotifSupport;
  enableNotifications: () => Promise<NotifSupport>;
  disableNotifications: () => void;
  dueModalOpen: boolean;
  dismissDue: () => void;
}

const ReminderContext = createContext<ReminderContextValue | null>(null);

export const DUE_MESSAGES = [
  'Waktunya peduli diri! Yuk ganti pembalut supaya tetap nyaman. 💜',
  'Sudah sekitar 4 jam — saatnya ganti pembalut, walau belum terasa penuh.',
  'Kamu hebat sudah menjaga rutinitas. Yuk ganti pembalut sekarang.',
];

export function ReminderProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useLocalStorage<unknown>(STORAGE_KEYS.reminder, T.initialReminderState);
  const [notifEnabledRaw, setNotifEnabled] = useLocalStorage<boolean>(STORAGE_KEYS.notifications, false);
  const state = useMemo(() => T.parseReminderState(raw), [raw]);
  const [now, setNow] = useState(() => Date.now());
  const [notifSupport, setNotifSupport] = useState<NotifSupport>(() => getNotificationSupport());
  const [dismissedFor, setDismissedFor] = useState<number | null>(null);
  const [storageOk] = useState(() => isStorageAvailable());

  // Tick setiap detik hanya saat berjalan.
  useEffect(() => {
    setNow(Date.now());
    if (state.status !== 'running') return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    const onVisible = () => setNow(Date.now());
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [state.status, state.dueAt]);

  const due = T.isDue(state, now);
  const notifEnabled = notifEnabledRaw && notifSupport === 'granted';

  // Notifikasi sekali per siklus.
  useEffect(() => {
    if (!due || state.notifiedFor === state.dueAt) return;
    setRaw(T.markNotified(state));
    if (notifEnabled) {
      void showNotification(`${campaign.name}: waktunya ganti pembalut`, DUE_MESSAGES[0]);
    }
  }, [due, state, notifEnabled, setRaw]);

  const apply = useCallback(
    (fn: (s: T.ReminderState, n: number) => T.ReminderState) => {
      const n = Date.now();
      setNow(n);
      setRaw((prev: unknown) => fn(T.parseReminderState(prev), n));
    },
    [setRaw],
  );

  const enableNotifications = useCallback(async () => {
    const result = await requestNotificationPermission();
    setNotifSupport(result);
    setNotifEnabled(result === 'granted');
    return result;
  }, [setNotifEnabled]);

  const value: ReminderContextValue = {
    state,
    now,
    remainingMs: T.getRemainingMs(state, now),
    progress: T.getProgress(state, now),
    due,
    storageOk,
    start: (ms) => apply((s, n) => T.start(s, n, ms ?? s.intervalMs)),
    changed: () => {
      setDismissedFor(null);
      apply((s, n) => T.markChanged(s, n));
    },
    pause: () => apply((s, n) => T.pause(s, n)),
    resume: () => apply((s, n) => T.resume(s, n)),
    stop: () => apply((s) => T.stop(s)),
    changeInterval: (ms) => apply((s) => T.changeInterval(s, ms)),
    notifEnabled,
    notifSupport,
    enableNotifications,
    disableNotifications: () => setNotifEnabled(false),
    dueModalOpen: due && dismissedFor !== state.dueAt,
    dismissDue: () => setDismissedFor(state.dueAt),
  };

  return <ReminderContext.Provider value={value}>{children}</ReminderContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useReminder() {
  const ctx = useContext(ReminderContext);
  if (!ctx) throw new Error('useReminder harus dipakai di dalam ReminderProvider');
  return ctx;
}
