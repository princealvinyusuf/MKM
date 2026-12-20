import { useEffect } from 'react';
import { campaign } from '../config/campaign';

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${campaign.name}` : `${campaign.name} — ${campaign.tagline}`;
  }, [title]);
}
