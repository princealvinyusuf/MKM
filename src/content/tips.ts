import type { ContentStatus, LifeStage } from './types';

export interface Situation {
  id: string;
  label: string;
  icon: 'school' | 'graduation' | 'briefcase' | 'bus' | 'dumbbell';
  intro: string;
  tips: { title: string; text: string }[];
  stages: LifeStage[];
  status: ContentStatus;
}

export const SITUATIONS: Situation[] = [
  {
    id: 'sekolah',
    label: 'Saat sekolah',
    icon: 'school',
    intro: 'Jadwal sekolah padat, tapi ada jam istirahat yang bisa dimanfaatkan.',
    stages: ['remaja-awal', 'pelajar'],
    status: 'prototype',
    tips: [
      { title: 'Siapkan pouch kecil', text: 'Isi 2–3 pembalut, tisu, dan kantong kecil untuk membungkus pembalut bekas.' },
      { title: 'Manfaatkan jam istirahat', text: 'Istirahat pertama dan kedua bisa jadi waktu yang pas untuk ganti, kira-kira setiap 4 jam.' },
      { title: 'Ajak teman yang kamu percaya', text: 'Saling mengingatkan atau menemani ke toilet bisa bikin lebih tenang.' },
      { title: 'Tahu harus ke mana', text: 'Kenali UKS atau guru yang bisa dimintai bantuan bila kamu butuh pembalut atau merasa kurang sehat.' },
    ],
  },
  {
    id: 'kuliah',
    label: 'Saat kuliah',
    icon: 'graduation',
    intro: 'Jadwal kelas, praktikum, dan organisasi kadang berurutan tanpa jeda.',
    stages: ['dewasa-muda'],
    status: 'prototype',
    tips: [
      { title: 'Lihat jadwal di pagi hari', text: 'Tandai jeda antar kelas yang bisa dipakai untuk ganti pembalut.' },
      { title: 'Pakai pengingat', text: 'Nyalakan pengingat 4 jam saat memakai pembalut baru supaya tidak lupa saat fokus.' },
      { title: 'Simpan cadangan di loker/tas', text: 'Sediakan stok kecil di tas laptop atau loker kampus.' },
      { title: 'Izin sebentar itu wajar', text: 'Kalau kelas panjang, keluar sebentar untuk ke toilet adalah hal yang biasa.' },
    ],
  },
  {
    id: 'bekerja',
    label: 'Saat bekerja',
    icon: 'briefcase',
    intro: 'Rapat dan target kerja bisa membuat kita lupa waktu.',
    stages: ['dewasa-muda'],
    status: 'prototype',
    tips: [
      { title: 'Ganti sebelum rapat panjang', text: 'Sempatkan ganti pembalut sebelum rapat atau shift panjang dimulai.' },
      { title: 'Kit di meja/loker', text: 'Simpan pembalut, tisu basah tanpa pewangi, dan pakaian dalam cadangan di tempat kerja.' },
      { title: 'Gabungkan dengan rutinitas', text: 'Kaitkan dengan kebiasaan lain, misalnya setiap istirahat makan siang atau isi ulang botol minum.' },
      { title: 'Shift di lapangan/pabrik', text: 'Kalau waktu istirahat terbatas, pakai pembalut dengan daya serap sesuai dan manfaatkan setiap jeda resmi.' },
    ],
  },
  {
    id: 'bepergian',
    label: 'Saat bepergian',
    icon: 'bus',
    intro: 'Perjalanan ke Tanjung Pinang, antar pulau, atau sekadar keliling Batam bisa memakan waktu.',
    stages: ['remaja-awal', 'pelajar', 'dewasa-muda'],
    status: 'prototype',
    tips: [
      { title: 'Ganti sebelum berangkat', text: 'Mulai perjalanan dengan pembalut baru dan nyalakan pengingat.' },
      { title: 'Petakan tempat singgah', text: 'Pelabuhan, SPBU, masjid, dan pusat perbelanjaan biasanya punya toilet.' },
      { title: 'Bawa kit lengkap', text: 'Pembalut, tisu, hand sanitizer, kantong kecil, dan air minum.' },
      { title: 'Kalau tidak ada tempat sampah', text: 'Bungkus rapat pembalut bekas dan simpan di kantong tertutup sampai menemukan tempat sampah.' },
    ],
  },
  {
    id: 'olahraga',
    label: 'Olahraga & kegiatan panjang',
    icon: 'dumbbell',
    intro: 'Olahraga, pramuka, lomba, atau acara seharian tetap bisa dijalani dengan nyaman.',
    stages: ['remaja-awal', 'pelajar', 'dewasa-muda'],
    status: 'prototype',
    tips: [
      { title: 'Ganti sebelum mulai', text: 'Pakai pembalut baru tepat sebelum kegiatan supaya lebih tenang.' },
      { title: 'Setelah berkeringat', text: 'Keringat membuat pembalut lebih lembap — ganti setelah kegiatan selesai.' },
      { title: 'Pakaian yang mendukung', text: 'Pakaian dalam yang pas dan celana gelap bisa membantu kamu lebih percaya diri.' },
      { title: 'Boleh istirahat', text: 'Kalau merasa nyeri atau lelah, istirahat itu bentuk peduli diri, bukan kelemahan.' },
    ],
  },
];

/** Untuk kondisi terbatas — tanpa menyalahkan individu. */
export const LIMITED_ACCESS_TIPS = {
  status: 'needs-verification' as ContentStatus,
  title: 'Kalau kondisinya tidak ideal',
  intro:
    'Tidak semua tempat punya toilet yang layak, air bersih, atau stok pembalut. Itu bukan kesalahanmu. Lakukan yang bisa dilakukan, sesuai kondisi:',
  items: [
    'Tidak ada air mengalir? Gunakan tisu atau hand sanitizer untuk tangan, lalu bersihkan diri saat menemukan air bersih.',
    'Toilet tidak privat? Ajak teman yang dipercaya untuk berjaga di luar.',
    'Kehabisan pembalut? Tanyakan ke UKS, guru, rekan kerja, atau teman — meminta bantuan itu wajar.',
    'Tidak ada tempat sampah? Bungkus rapat dan simpan di kantong tertutup sampai bisa dibuang.',
    'Biaya pembalut jadi beban? Pembalut kain yang dicuci dan dijemur kering bisa menjadi alternatif; sekolah atau puskesmas mungkin punya program bantuan.',
  ],
  refs: ['unicef-mhh-2019', 'jmp-mhm'],
};

export const CARE_KIT = [
  'Pembalut cadangan (2–3 buah)',
  'Tisu kering',
  'Kantong kecil untuk pembalut bekas',
  'Hand sanitizer / sabun kecil',
  'Pakaian dalam cadangan',
  'Air minum',
];
