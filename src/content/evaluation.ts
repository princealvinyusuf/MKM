export type EvalDimension = 'pemahaman' | 'sikap' | 'motivasi' | 'kemudahan' | 'desain';

export interface EvalItem {
  id: string;
  dimension: EvalDimension;
  statement: string;
}

export const EVAL_DIMENSIONS: Record<EvalDimension, { label: string; kap: string }> = {
  pemahaman: { label: 'Pemahaman anjuran penggantian', kap: 'Knowledge' },
  sikap: { label: 'Sikap terhadap ganti sebelum penuh', kap: 'Attitude' },
  motivasi: { label: 'Motivasi menjadikannya rutinitas', kap: 'Practice / Motivation' },
  kemudahan: { label: 'Kemudahan memahami konten', kap: 'Ability' },
  desain: { label: 'Kualitas & daya tarik desain', kap: 'Komunikasi visual' },
};

export const LIKERT_LABELS = ['Sangat tidak setuju', 'Tidak setuju', 'Netral', 'Setuju', 'Sangat setuju'];

export const EVAL_ITEMS: EvalItem[] = [
  { id: 'p1', dimension: 'pemahaman', statement: 'Saya memahami bahwa pembalut sebaiknya diganti secara berkala, sekitar setiap 4 jam.' },
  { id: 'p2', dimension: 'pemahaman', statement: 'Saya tahu kapan pembalut perlu diganti lebih awal dari 4 jam.' },
  { id: 's1', dimension: 'sikap', statement: 'Menurut saya, mengganti pembalut sebelum terasa penuh itu penting.' },
  { id: 's2', dimension: 'sikap', statement: 'Saya merasa mengganti pembalut secara teratur adalah bentuk peduli diri.' },
  { id: 'm1', dimension: 'motivasi', statement: 'Saya ingin mencoba menjadikan penggantian pembalut sebagai rutinitas.' },
  { id: 'm2', dimension: 'motivasi', statement: 'Saya tertarik memakai pengingat untuk membantu mengganti pembalut.' },
  { id: 'k1', dimension: 'kemudahan', statement: 'Informasi di website ini mudah saya pahami.' },
  { id: 'k2', dimension: 'kemudahan', statement: 'Saya mudah menemukan informasi yang saya butuhkan.' },
  { id: 'd1', dimension: 'desain', statement: 'Tampilan website ini menarik.' },
  { id: 'd2', dimension: 'desain', statement: 'Pesan kampanye "Jangan Tunggu Penuh" tersampaikan dengan jelas.' },
];
