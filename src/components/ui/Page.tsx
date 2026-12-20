import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { getReferences } from '../../content/references';
import { StatusBadge } from './Badge';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function PageHeader({
  eyebrow,
  title,
  description,
  illustration,
  children,
  tone = 'lavender',
}: {
  eyebrow: string;
  title: string;
  description: ReactNode;
  illustration?: ReactNode;
  children?: ReactNode;
  tone?: 'lavender' | 'blush' | 'mint';
}) {
  useDocumentTitle(title);
  const bg = {
    lavender: 'from-lavender-100 via-lavender-50 to-cream',
    blush: 'from-blush via-blush-50 to-cream',
    mint: 'from-mint via-mint-50 to-cream',
  }[tone];
  return (
    <header className={`bg-gradient-to-b ${bg}`}>
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-8 pt-8 sm:px-6 sm:pt-12 md:grid-cols-[1.4fr_1fr] md:pb-12">
        <div className="motion-safe:animate-fade-up">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-grape">{eyebrow}</p>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h1>
          <div className="mt-4 max-w-2xl text-base text-ink-soft sm:text-lg">{description}</div>
          {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
        </div>
        {illustration && (
          <div className="mx-auto hidden w-full max-w-xs md:block" aria-hidden>
            {illustration}
          </div>
        )}
      </div>
    </header>
  );
}

export function ProgressBar({ value, label, className = '' }: { value: number; label: string; className?: string }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div className={className}>
      <div
        className="h-3 w-full overflow-hidden rounded-full bg-lavender-100"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div className="h-full rounded-full bg-gradient-to-r from-lavender to-grape transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function ProgressRing({
  value,
  size = 240,
  stroke = 16,
  children,
  trackClass = 'text-lavender-100',
  barClass = 'text-grape',
}: {
  value: number;
  size?: number;
  stroke?: number;
  children?: ReactNode;
  trackClass?: string;
  barClass?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.min(1, Math.max(0, value));
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size, maxWidth: '100%' }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} stroke="currentColor" className={trackClass} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          stroke="currentColor"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          className={`${barClass} transition-[stroke-dashoffset] duration-700 ease-out`}
        />
      </svg>
      <div className="relative z-10 text-center">{children}</div>
    </div>
  );
}

/** Daftar sumber ringkas yang dapat dibuka/tutup. */
export function SourceList({ refIds, className = '' }: { refIds: string[]; className?: string }) {
  const refs = getReferences(refIds);
  if (!refs.length) return null;
  return (
    <details className={`group rounded-xl bg-white/70 text-sm ring-1 ring-ink/5 ${className}`}>
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl px-3 py-2 font-semibold text-grape hover:bg-lavender-50 [&::-webkit-details-marker]:hidden">
        <BookOpen aria-hidden className="size-4" />
        Sumber ({refs.length})
        <span className="ml-auto text-xs text-ink-soft group-open:hidden">Lihat</span>
        <span className="ml-auto hidden text-xs text-ink-soft group-open:inline">Tutup</span>
      </summary>
      <ul className="space-y-2 px-3 pb-3 pt-1">
        {refs.map((r) => (
          <li key={r.id} className="leading-snug text-ink-soft">
            {r.url ? (
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline decoration-lavender underline-offset-2 hover:text-grape">
                {r.title}
                <ExternalLink aria-hidden className="ml-1 inline size-3" />
                <span className="sr-only"> (membuka tab baru)</span>
              </a>
            ) : (
              <span className="font-medium text-ink">{r.title}</span>
            )}{' '}
            — {r.publisher}, {r.year}. <StatusBadge status={r.status} className="ml-1 align-middle !py-0.5" />
          </li>
        ))}
      </ul>
    </details>
  );
}

/** CTA kontekstual (Prompt — Fogg) yang mengarahkan ke langkah berikutnya dalam alur pengguna. */
export function NextStep({ to, title, text, label }: { to: string; title: string; text: string; label: string }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6">
      <div className="flex flex-col items-start gap-4 rounded-[var(--radius-panel)] bg-grape p-6 text-white shadow-lift sm:flex-row sm:items-center sm:p-8">
        <div className="flex-1">
          <p className="text-sm font-semibold uppercase tracking-wider text-lavender-100">Langkah berikutnya</p>
          <p className="mt-1 text-xl font-extrabold sm:text-2xl">{title}</p>
          <p className="mt-1 text-lavender-50">{text}</p>
        </div>
        <Link
          to={to}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-grape shadow-soft transition hover:bg-blush focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
        >
          {label}
          <ArrowRight aria-hidden className="size-5" />
        </Link>
      </div>
    </div>
  );
}
