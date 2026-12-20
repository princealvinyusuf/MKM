/**
 * Status konten — memisahkan konten final, prototipe, dan yang perlu verifikasi ahli.
 * - final: copy kampanye/ajakan non-medis yang sudah disetujui tim.
 * - prototype: copy kreatif/ilustratif yang masih bisa berubah (cerita fiktif, mascot, dsb.).
 * - needs-verification: fakta kesehatan/statistik yang WAJIB ditinjau tenaga kesehatan sebelum publikasi.
 */
export type ContentStatus = 'final' | 'prototype' | 'needs-verification';

export type LifeStage = 'remaja-awal' | 'pelajar' | 'dewasa-muda';

export interface LifeStageInfo {
  id: LifeStage;
  label: string;
  range: string;
  description: string;
  emoji: string;
}

export const LIFE_STAGES: LifeStageInfo[] = [
  {
    id: 'remaja-awal',
    label: 'Baru Mengenal Menstruasi',
    range: 'kira-kira 10–13 tahun',
    description: 'Bahasa sederhana dan langkah yang mudah diikuti.',
    emoji: '🌱',
  },
  {
    id: 'pelajar',
    label: 'Pelajar',
    range: 'kira-kira 14–17 tahun',
    description: 'Tips untuk sekolah, ekskul, dan kegiatan bersama teman.',
    emoji: '🎒',
  },
  {
    id: 'dewasa-muda',
    label: 'Mahasiswi & Pekerja',
    range: 'kira-kira 18–24 tahun',
    description: 'Tips untuk jadwal kuliah, kerja, dan aktivitas mandiri.',
    emoji: '💼',
  },
];
