import type { ContentStatus } from './types';

export interface EduTopic {
  id: string;
  icon: 'droplet' | 'sparkles' | 'clock' | 'heart' | 'package' | 'hand' | 'trash';
  title: string;
  summary: string;
  /** Versi bahasa lebih sederhana untuk kategori "Baru Mengenal Menstruasi". */
  summarySimple?: string;
  points: string[];
  status: ContentStatus;
  refs: string[];
}

export const EDU_TOPICS: EduTopic[] = [
  {
    id: 'apa-itu',
    icon: 'droplet',
    title: 'Apa itu menstruasi?',
    summary:
      'Menstruasi adalah proses alami ketika lapisan dinding rahim luruh dan keluar melalui vagina dalam bentuk darah. Biasanya terjadi sekitar sebulan sekali dan berlangsung beberapa hari.',
    summarySimple:
      'Menstruasi (haid) adalah hal alami yang dialami tubuh perempuan. Darah keluar beberapa hari, biasanya sekitar sebulan sekali. Ini tanda tubuh sedang tumbuh.',
    points: [
      'Menstruasi adalah bagian normal dari tumbuh dewasa — bukan hal kotor atau memalukan.',
      'Lama dan banyaknya darah bisa berbeda pada tiap orang, dan bisa berubah dari bulan ke bulan.',
      'Kalau ada nyeri hebat, darah sangat banyak, atau hal yang membuatmu khawatir, bicarakan dengan orang tua, guru UKS, atau tenaga kesehatan.',
    ],
    status: 'needs-verification',
    refs: ['nhs-periods', 'hennegan-2021'],
  },
  {
    id: 'mkm',
    icon: 'sparkles',
    title: 'Manajemen Kebersihan Menstruasi (MKM)',
    summary:
      'MKM berarti bisa memakai produk menstruasi yang bersih, menggantinya secara privat sesering yang diperlukan, membersihkan diri dengan sabun dan air, serta membuang produk bekas dengan aman.',
    summarySimple:
      'MKM artinya cara menjaga tubuh tetap bersih dan nyaman saat haid: pakai pembalut bersih, ganti secara rutin, cuci tangan, dan buang pembalut bekas dengan benar.',
    points: [
      'Produk menstruasi yang bersih.',
      'Tempat privat untuk mengganti, sesering yang diperlukan.',
      'Sabun dan air untuk membersihkan diri.',
      'Tempat membuang produk bekas dengan aman.',
    ],
    status: 'needs-verification',
    refs: ['jmp-mhm', 'unicef-mhh-2019'],
  },
  {
    id: 'ganti-teratur',
    icon: 'clock',
    title: 'Kenapa ganti pembalut secara teratur?',
    summary:
      'Mengganti pembalut secara berkala membantu area kewanitaan tetap kering, bersih, dan nyaman, serta mengurangi rasa lembap, bau, dan risiko bocor.',
    summarySimple:
      'Ganti pembalut secara rutin bikin kamu tetap merasa kering, bersih, dan nyaman — jadi bisa fokus main dan belajar.',
    points: [
      'Kampanye ini memakai acuan sekitar setiap 4 jam untuk pembalut sekali pakai.',
      'Ganti lebih cepat kalau pembalut sudah basah, penuh, atau terasa tidak nyaman.',
      'Kebiasaan rutin membantu kamu tidak perlu menunggu sampai terasa penuh.',
    ],
    status: 'needs-verification',
    refs: ['unicef-mhh-2019', 'kemenkes-ayosehat'],
  },
  {
    id: 'nyaman',
    icon: 'heart',
    title: 'Nyaman & bersih saat menstruasi',
    summary:
      'Rasa nyaman adalah bagian dari peduli diri. Pakaian dalam yang bersih dan menyerap keringat, minum air cukup, dan istirahat juga membantu.',
    points: [
      'Pilih pakaian dalam yang bersih, kering, dan nyaman.',
      'Bawa pembalut cadangan dan pakaian dalam ganti bila memungkinkan.',
      'Tidak perlu malu bertanya soal menstruasi pada orang yang kamu percaya.',
    ],
    status: 'needs-verification',
    refs: ['unicef-mhh-2019', 'hennegan-2021'],
  },
  {
    id: 'kebersihan-diri',
    icon: 'hand',
    title: 'Kebersihan tangan & area genital',
    summary:
      'Cuci tangan sebelum dan sesudah mengganti pembalut. Bersihkan area genital dari depan ke belakang dengan air bersih, lalu keringkan.',
    summarySimple:
      'Cuci tangan pakai sabun sebelum dan sesudah ganti pembalut. Bersihkan dari depan ke belakang dengan air, lalu keringkan pakai tisu atau handuk bersih.',
    points: [
      'Cuci tangan dengan sabun dan air mengalir sebelum & sesudah mengganti.',
      'Basuh area genital dengan air bersih dari arah depan ke belakang.',
      'Keringkan dengan tisu atau handuk bersih sebelum memakai pembalut baru.',
      'Tidak perlu memakai sabun pewangi atau produk pembersih khusus di bagian dalam vagina — tanyakan tenaga kesehatan bila ragu.',
    ],
    status: 'needs-verification',
    refs: ['cdc-handwashing', 'unicef-mhh-2019', 'nhs-periods'],
  },
  {
    id: 'buang',
    icon: 'trash',
    title: 'Cara membuang pembalut sekali pakai',
    summary:
      'Pembalut bekas dibungkus lalu dibuang ke tempat sampah — jangan dibuang ke kloset karena dapat menyumbat saluran.',
    points: [
      'Lepas pembalut dan gulung dengan bagian dalam menghadap ke dalam.',
      'Bungkus dengan pembungkus pembalut baru, kertas, atau kantong kecil.',
      'Buang ke tempat sampah (sebaiknya yang bertutup).',
      'Cuci tangan dengan sabun setelahnya.',
    ],
    status: 'needs-verification',
    refs: ['unicef-mhh-2019'],
  },
];

export interface ProductInfo {
  id: string;
  name: string;
  description: string;
  changeGuide: string;
  note?: string;
  status: ContentStatus;
  refs: string[];
}

/** Interval 4 jam HANYA acuan untuk pembalut. Produk lain mengikuti petunjuk produk/tenaga kesehatan. */
export const PRODUCTS: ProductInfo[] = [
  {
    id: 'pembalut',
    name: 'Pembalut sekali pakai',
    description: 'Paling umum digunakan. Ditempel di pakaian dalam, dipakai sekali lalu dibuang.',
    changeGuide: 'Acuan kampanye: sekitar setiap 4 jam, atau lebih cepat bila basah, penuh, atau tidak nyaman.',
    status: 'needs-verification',
    refs: ['unicef-mhh-2019', 'kemenkes-ayosehat'],
  },
  {
    id: 'pembalut-kain',
    name: 'Pembalut kain (bisa dicuci)',
    description: 'Dapat dipakai ulang setelah dicuci bersih dan dijemur hingga benar-benar kering, sebaiknya di bawah sinar matahari.',
    changeGuide: 'Ganti secara berkala seperti pembalut biasa; ikuti petunjuk produsen.',
    status: 'needs-verification',
    refs: ['unicef-mhh-2019'],
  },
  {
    id: 'tampon',
    name: 'Tampon',
    description: 'Dimasukkan ke dalam vagina. Lebih jarang dipakai di Indonesia.',
    changeGuide: 'Punya anjuran durasi tersendiri sesuai petunjuk kemasan — interval 4 jam kampanye ini tidak berlaku untuk tampon.',
    note: 'Baca petunjuk kemasan dan tanyakan tenaga kesehatan sebelum mencoba.',
    status: 'needs-verification',
    refs: ['fda-tampons'],
  },
  {
    id: 'cup',
    name: 'Menstrual cup',
    description: 'Wadah silikon lentur yang menampung darah di dalam vagina, bisa dipakai ulang.',
    changeGuide: 'Waktu pengosongan & cara membersihkannya mengikuti petunjuk produsen — bukan acuan 4 jam kampanye ini.',
    note: 'Tanyakan tenaga kesehatan bila ingin mencoba.',
    status: 'needs-verification',
    refs: ['vaneijk-2019'],
  },
  {
    id: 'celana',
    name: 'Celana menstruasi',
    description: 'Pakaian dalam dengan lapisan penyerap yang bisa dicuci dan dipakai ulang.',
    changeGuide: 'Ikuti petunjuk produsen sesuai daya serap dan banyaknya aliran.',
    status: 'needs-verification',
    refs: ['nhs-periods'],
  },
];

export const HANDWASH_STEPS = [
  { title: 'Basahi', text: 'Basahi tangan dengan air bersih mengalir.' },
  { title: 'Sabuni', text: 'Gosok sabun ke telapak, punggung tangan, sela jari, dan kuku.' },
  { title: 'Gosok', text: 'Gosok setidaknya 20 detik — kira-kira dua kali lagu "Selamat Ulang Tahun".' },
  { title: 'Bilas', text: 'Bilas sampai bersih dengan air mengalir.' },
  { title: 'Keringkan', text: 'Keringkan dengan tisu atau handuk bersih.' },
];

export const DISPOSAL_STEPS = [
  { title: 'Lepas', text: 'Lepaskan pembalut dari pakaian dalam.' },
  { title: 'Gulung', text: 'Gulung rapat dengan sisi yang terpakai di bagian dalam.' },
  { title: 'Bungkus', text: 'Bungkus dengan pembungkus pembalut baru, kertas, atau kantong kecil.' },
  { title: 'Buang', text: 'Buang ke tempat sampah — bukan ke kloset.' },
  { title: 'Cuci tangan', text: 'Cuci tangan dengan sabun dan air.' },
];
