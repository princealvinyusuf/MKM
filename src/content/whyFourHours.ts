import type { ContentStatus } from './types';

export interface TimelineStop {
  hour: number;
  title: string;
  text: string;
  action: string;
}

/**
 * Timeline 0–4 jam bersifat EDUKATIF/ajakan kebiasaan, bukan gambaran perubahan
 * biologis yang pasti pada jam tertentu.
 */
export const TIMELINE: TimelineStop[] = [
  {
    hour: 0,
    title: 'Mulai segar',
    text: 'Pembalut baru terpasang. Tubuh terasa bersih dan siap beraktivitas.',
    action: 'Tekan "Mulai Pengingat" kalau mau dibantu mengingat.',
  },
  {
    hour: 1,
    title: 'Fokus beraktivitas',
    text: 'Belajar, kerja, atau main seperti biasa. Kamu tidak perlu terus memikirkannya.',
    action: 'Pastikan pembalut cadangan ada di tas.',
  },
  {
    hour: 2,
    title: 'Cek kenyamanan',
    text: 'Saat ada waktu istirahat, tanyakan ke diri sendiri: masih nyaman? Kalau sudah basah atau aliran deras, boleh ganti lebih awal.',
    action: 'Dengarkan tubuhmu.',
  },
  {
    hour: 3,
    title: 'Rencanakan waktunya',
    text: 'Cari jeda yang pas — sebelum pelajaran berikutnya, rapat, atau perjalanan.',
    action: 'Siapkan kit kecil: pembalut, tisu, kantong kecil.',
  },
  {
    hour: 4,
    title: 'Waktunya ganti',
    text: 'Walau belum terasa penuh, ini saat yang baik untuk mengganti pembalut. Kamu tetap nyaman untuk aktivitas berikutnya.',
    action: 'Ganti, cuci tangan, lalu tekan "Sudah Ganti".',
  },
];

export interface FlowLevel {
  id: 'ringan' | 'sedang' | 'deras';
  label: string;
  description: string;
  guide: string;
}

export const FLOW_LEVELS: FlowLevel[] = [
  {
    id: 'ringan',
    label: 'Aliran ringan',
    description: 'Darah sedikit, pembalut belum terlihat penuh.',
    guide:
      'Tetap ganti secara berkala. Walau darahnya sedikit, pembalut yang dipakai lama tetap bisa terasa lembap karena keringat dan cairan tubuh.',
  },
  {
    id: 'sedang',
    label: 'Aliran sedang',
    description: 'Darah cukup banyak di hari-hari biasa menstruasi.',
    guide: 'Acuan sekitar 4 jam cocok sebagai pengingat. Ganti lebih awal bila mulai terasa basah atau tidak nyaman.',
  },
  {
    id: 'deras',
    label: 'Aliran deras',
    description: 'Biasanya di hari-hari awal, pembalut cepat terasa basah.',
    guide:
      'Kemungkinan perlu ganti lebih sering dari 4 jam. Pembalut dengan daya serap lebih tinggi bisa membantu. Bila sangat deras hingga harus ganti tiap 1–2 jam dalam waktu lama, konsultasikan ke tenaga kesehatan.',
  },
];

export const CHANGE_EARLIER = [
  'Pembalut terasa basah atau lembap.',
  'Pembalut sudah penuh atau hampir bocor.',
  'Terasa tidak nyaman, gatal, atau lecet.',
  'Aliran sedang deras (biasanya hari-hari awal).',
  'Habis berkeringat banyak, misalnya setelah olahraga.',
  'Sebelum kegiatan panjang yang sulit mencari toilet.',
];

export const WHY_NOT_WAIT = [
  {
    title: '"Belum penuh" bukan berarti "masih nyaman"',
    text: 'Pembalut bisa terasa lembap karena darah, keringat, dan cairan tubuh walau belum terlihat penuh.',
  },
  {
    title: 'Menunggu penuh = mudah terlupa',
    text: 'Saat sibuk, rasa penuh sering baru disadari ketika sudah tidak nyaman atau hampir bocor.',
  },
  {
    title: 'Rutinitas lebih ringan dari mengingat-ingat',
    text: 'Dengan acuan waktu yang jelas, kamu tidak perlu terus memikirkannya — cukup ikuti pengingatmu.',
  },
];

export const WHY_STATUS: ContentStatus = 'needs-verification';
export const WHY_REFS = ['unicef-mhh-2019', 'jmp-mhm', 'kemenkes-ayosehat', 'fda-tampons'];
