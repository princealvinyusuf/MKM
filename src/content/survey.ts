import type { ContentStatus } from './types';

export interface SurveyStat {
  id: string;
  value: number; // persen
  label: string;
  plain: string; // kalimat mudah dipahami
}

export const SURVEY = {
  status: 'needs-verification' as ContentStatus,
  sampleSize: 57,
  population: 'perempuan berusia 13–24 tahun di Kota Batam',
  period: '1–7 November 2026',
  sourceRefId: 'survei-awal-2026',
  caveat:
    'Temuan awal dari sampel terbatas (57 responden). Angka ini bukan statistik yang mewakili seluruh perempuan di Kota Batam.',
  stats: [
    {
      id: 'jadwal',
      value: 63.2,
      label: 'belum punya jadwal ganti pembalut yang tetap',
      plain: 'Sekitar 6 dari 10 responden belum punya jadwal ganti yang tetap.',
    },
    {
      id: 'menunda',
      value: 66.7,
      label: 'pernah atau sering menunda penggantian yang direncanakan',
      plain: 'Sekitar 2 dari 3 responden pernah menunda.',
    },
    {
      id: 'penuh',
      value: 82.5,
      label: 'cenderung menunggu pembalut terasa penuh dulu',
      plain: 'Sekitar 8 dari 10 responden menunggu sampai terasa penuh.',
    },
    {
      id: 'sibuk',
      value: 75.4,
      label: 'menyebut kesibukan sebagai alasan menunda',
      plain: 'Sekitar 3 dari 4 responden menunda karena sibuk.',
    },
  ] satisfies SurveyStat[],
};

export function formatPercent(n: number): string {
  return `${n.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}
