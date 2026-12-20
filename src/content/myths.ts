import type { ContentStatus } from './types';

export interface MythItem {
  id: string;
  statement: string;
  answer: 'mitos' | 'fakta';
  headline: string;
  explanation: string;
  refs: string[];
  status: ContentStatus;
}

export const MYTHS: MythItem[] = [
  {
    id: 'tunggu-penuh',
    statement: 'Pembalut cukup diganti ketika sudah terasa penuh.',
    answer: 'mitos',
    headline: 'Tidak perlu menunggu penuh.',
    explanation:
      'Banyak orang memang menunggu sampai terasa penuh — itu wajar, apalagi saat sibuk. Tapi pembalut bisa terasa lembap lebih dulu. Mengganti secara berkala (acuan kampanye: sekitar 4 jam) membantu kamu tetap kering dan nyaman.',
    refs: ['unicef-mhh-2019', 'jmp-mhm'],
    status: 'needs-verification',
  },
  {
    id: 'darah-sedikit',
    statement: 'Kalau darah menstruasinya sedikit, pembalut tidak perlu diganti.',
    answer: 'mitos',
    headline: 'Tetap perlu diganti secara berkala.',
    explanation:
      'Walau darahnya sedikit, pembalut yang dipakai lama tetap menampung keringat dan cairan tubuh, sehingga bisa terasa lembap dan kurang nyaman. Di hari aliran ringan pun, ganti secara rutin ya.',
    refs: ['unicef-mhh-2019'],
    status: 'needs-verification',
  },
  {
    id: 'repot-sekolah',
    statement: 'Mengganti pembalut di sekolah itu terlalu merepotkan, jadi tunggu sampai pulang saja.',
    answer: 'mitos',
    headline: 'Bisa dibuat lebih mudah dengan sedikit persiapan.',
    explanation:
      'Rasa repot itu nyata, dan bukan salahmu. Membawa kit kecil (pembalut, tisu, kantong kecil) dan memanfaatkan jam istirahat bisa membantu. Kalau fasilitas toilet di sekolah sulit, kamu bisa minta bantuan guru UKS atau wali kelas.',
    refs: ['unicef-mhh-2019'],
    status: 'needs-verification',
  },
  {
    id: 'buang-kloset',
    statement: 'Pembalut bekas boleh dibuang ke kloset supaya praktis.',
    answer: 'mitos',
    headline: 'Buang ke tempat sampah, bukan kloset.',
    explanation:
      'Pembalut tidak hancur di air dan bisa menyumbat saluran. Gulung, bungkus dengan kertas atau kantong kecil, lalu buang ke tempat sampah. Jangan lupa cuci tangan.',
    refs: ['unicef-mhh-2019'],
    status: 'needs-verification',
  },
  {
    id: 'memalukan',
    statement: 'Menstruasi adalah hal yang memalukan dan harus disembunyikan.',
    answer: 'mitos',
    headline: 'Menstruasi itu alami dan normal.',
    explanation:
      'Menstruasi adalah proses tubuh yang sehat dan dialami banyak perempuan. Menjaga privasi itu boleh, tapi kamu tidak perlu malu. Membicarakannya dengan orang yang dipercaya justru membantu kamu merawat diri.',
    refs: ['hennegan-2021', 'unicef-mhh-2019'],
    status: 'needs-verification',
  },
  {
    id: 'cuci-tangan',
    statement: 'Cuci tangan sebelum dan sesudah mengganti pembalut itu penting.',
    answer: 'fakta',
    headline: 'Betul! Tangan bersih, rasa nyaman.',
    explanation:
      'Mencuci tangan dengan sabun dan air sebelum dan sesudah mengganti pembalut adalah bagian dari Manajemen Kebersihan Menstruasi.',
    refs: ['cdc-handwashing', 'jmp-mhm'],
    status: 'needs-verification',
  },
  {
    id: 'lebih-awal',
    statement: 'Pembalut boleh diganti lebih cepat dari 4 jam kalau sudah basah atau tidak nyaman.',
    answer: 'fakta',
    headline: 'Betul! 4 jam itu acuan, bukan batas.',
    explanation:
      'Acuan 4 jam di kampanye ini membantu membangun rutinitas. Kalau pembalut sudah basah, penuh, atau tidak nyaman, ganti saja lebih awal. Kebutuhan tiap orang bisa berbeda.',
    refs: ['unicef-mhh-2019', 'jmp-mhm'],
    status: 'needs-verification',
  },
  {
    id: 'semua-produk',
    statement: 'Aturan 4 jam berlaku sama untuk semua produk menstruasi, termasuk tampon dan menstrual cup.',
    answer: 'mitos',
    headline: 'Setiap produk punya petunjuknya sendiri.',
    explanation:
      'Acuan 4 jam di kampanye ini ditujukan untuk pembalut. Tampon, menstrual cup, dan celana menstruasi memiliki petunjuk pemakaian masing-masing dari produsen dan tenaga kesehatan.',
    refs: ['fda-tampons', 'vaneijk-2019'],
    status: 'needs-verification',
  },
];
