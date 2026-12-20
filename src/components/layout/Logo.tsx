import { Link } from 'react-router';
import { campaign } from '../../config/campaign';
import { Mascot } from '../illustrations/Mascot';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 rounded-xl" aria-label={`${campaign.name} — ke beranda`}>
      <span className="grid size-10 place-items-center rounded-2xl bg-lavender-50">
        <Mascot className="size-9" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block text-lg font-extrabold tracking-tight text-ink">{campaign.name}</span>
          <span className="block text-[0.7rem] font-semibold text-grape">Kampanye MKM · {campaign.city}</span>
        </span>
      )}
    </Link>
  );
}
