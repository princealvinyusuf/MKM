import type { ReactNode } from 'react';
import { CheckCircle2, FlaskConical, ShieldAlert } from 'lucide-react';
import type { ContentStatus } from '../../content/types';
import { campaign } from '../../config/campaign';

const tones = {
  lavender: 'bg-lavender-100 text-grape-dark',
  blush: 'bg-blush text-coral-dark',
  mint: 'bg-mint text-mint-dark',
  sun: 'bg-sun text-[#6b4a00]',
  white: 'bg-white text-ink ring-1 ring-ink/10',
} as const;

export function Badge({
  children,
  tone = 'lavender',
  className = '',
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}

const STATUS_META: Record<ContentStatus, { label: string; tone: keyof typeof tones; Icon: typeof CheckCircle2; title: string }> = {
  final: { label: 'Final', tone: 'mint', Icon: CheckCircle2, title: 'Konten final yang sudah disetujui tim.' },
  prototype: {
    label: 'Prototipe',
    tone: 'sun',
    Icon: FlaskConical,
    title: 'Konten prototipe/kreatif — masih dapat berubah.',
  },
  'needs-verification': {
    label: 'Perlu verifikasi ahli',
    tone: 'blush',
    Icon: ShieldAlert,
    title: 'Informasi kesehatan/statistik ini harus ditinjau tenaga kesehatan sebelum publikasi.',
  },
};

/** Penanda status konten. Disembunyikan otomatis bila `campaign.showContentStatus` = false. */
export function StatusBadge({ status, className = '' }: { status: ContentStatus; className?: string }) {
  if (!campaign.showContentStatus) return null;
  const m = STATUS_META[status];
  return (
    <Badge tone={m.tone} className={className}>
      <m.Icon aria-hidden className="size-3.5" />
      <span title={m.title}>{m.label}</span>
    </Badge>
  );
}

export { STATUS_META };
