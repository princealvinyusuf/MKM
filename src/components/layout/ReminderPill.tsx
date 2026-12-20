import { Link } from 'react-router';
import { AlarmClock, Pause } from 'lucide-react';
import { useReminder } from '../../context/ReminderContext';
import { formatDuration } from '../../lib/timer';

/** Pil countdown global (Prompt) — tampil di header saat pengingat aktif. */
export function ReminderPill() {
  const { state, remainingMs, due } = useReminder();
  if (state.status === 'idle') return null;
  const label = due ? 'Waktunya ganti!' : state.status === 'paused' ? `Dijeda ${formatDuration(remainingMs)}` : formatDuration(remainingMs);
  return (
    <Link
      to="/pengingat"
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-bold tabular-nums shadow-soft transition ${
        due ? 'bg-grape text-white motion-safe:animate-pulse' : 'bg-white text-grape ring-1 ring-lavender hover:bg-lavender-50'
      }`}
      aria-label={`Pengingat: ${label}. Buka halaman pengingat.`}
    >
      {state.status === 'paused' ? <Pause aria-hidden className="size-4" /> : <AlarmClock aria-hidden className="size-4" />}
      <span>{label}</span>
    </Link>
  );
}
