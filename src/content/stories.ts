import type { LifeStage } from './types';

export interface StoryChoice {
  label: string;
  outcome: string;
  /** Tidak menghakimi: pilihan "kurang ideal" tetap diberi respons empatik. */
  tone: 'supportive' | 'reflective';
}

export interface Story {
  id: string;
  title: string;
  character: string;
  setting: string;
  stages: LifeStage[];
  color: 'blush' | 'mint' | 'lavender' | 'sun';
  scenes: string[];
  question: string;
  choices: StoryChoice[];
  takeaway: string;
}

/** Semua cerita adalah FIKTIF — ilustrasi, bukan testimoni nyata. */
export const STORIES: Story[] = [
  {
    id: 'nayla-sekolah',
    title: 'Nayla dan Jadwal Padat di Sekolah',
    character: 'Nayla, kelas 8',
    setting: 'Sekolah',
    stages: ['remaja-awal', 'pelajar'],
    color: 'blush',
    scenes: [
      'Hari Senin, Nayla ada upacara, ulangan Matematika, lalu latihan paduan suara.',
      'Saat istirahat pertama, ia asyik mengobrol dan lupa kalau pembalutnya sudah dipakai sejak pagi.',
      'Menjelang istirahat kedua, ia mulai merasa kurang nyaman.',
    ],
    question: 'Kalau kamu jadi Nayla, apa yang kamu lakukan?',
    choices: [
      {
        label: 'Ambil pouch dan ganti pembalut saat istirahat kedua.',
        outcome:
          'Pilihan yang pas! Dengan pouch yang sudah disiapkan, Nayla cuma butuh beberapa menit. Ia kembali latihan paduan suara dengan nyaman.',
        tone: 'supportive',
      },
      {
        label: 'Tahan saja sampai pulang sekolah.',
        outcome:
          'Banyak yang pernah begini, terutama saat sibuk. Tapi menunggu sampai sore bisa bikin makin tidak nyaman. Coba siapkan pouch kecil dan manfaatkan istirahat kedua — rasanya lebih ringan dari yang dibayangkan.',
        tone: 'reflective',
      },
    ],
    takeaway: 'Jam istirahat bisa jadi "alarm alami" untuk mengganti pembalut.',
  },
  {
    id: 'dita-kuliah',
    title: 'Dita dan Jadwal Kuliah Beruntun',
    character: 'Dita, mahasiswi semester 3',
    setting: 'Kampus',
    stages: ['dewasa-muda'],
    color: 'lavender',
    scenes: [
      'Dita punya kelas dari jam 8 sampai jam 3 sore, lalu rapat organisasi.',
      'Ia sering baru sadar pembalutnya perlu diganti saat sudah terasa penuh.',
      'Hari ini ia mencoba sesuatu yang baru.',
    ],
    question: 'Apa yang sebaiknya Dita coba?',
    choices: [
      {
        label: 'Nyalakan pengingat 4 jam saat memakai pembalut baru di pagi hari.',
        outcome:
          'Pengingat berbunyi di jeda antar kelas. Dita ganti pembalut tanpa terburu-buru dan rapat sore terasa lebih nyaman.',
        tone: 'supportive',
      },
      {
        label: 'Mengandalkan rasa saja, ganti kalau sudah terasa penuh.',
        outcome:
          'Wajar kalau sudah terbiasa begitu. Tapi saat fokus kuliah, rasa penuh sering terlambat disadari. Pengingat sederhana bisa membantu tanpa perlu terus memikirkannya.',
        tone: 'reflective',
      },
    ],
    takeaway: 'Saat jadwal padat, biarkan pengingat yang mengingat untukmu.',
  },
  {
    id: 'rani-kerja',
    title: 'Rani Menjaga Nyaman Saat Bekerja',
    character: 'Rani, 22 tahun, staf administrasi',
    setting: 'Kantor',
    stages: ['dewasa-muda'],
    color: 'mint',
    scenes: [
      'Rani baru bekerja di sebuah kantor di Batam Centre.',
      'Hari ini ada rapat panjang dua jam setelah makan siang.',
      'Ia sudah memakai pembalut sejak jam 9 pagi.',
    ],
    question: 'Apa langkah Rani sebelum rapat?',
    choices: [
      {
        label: 'Ganti pembalut saat istirahat makan siang, sebelum rapat.',
        outcome: 'Rani masuk rapat dengan tenang dan bisa fokus presentasi. Langkah kecil, dampaknya terasa.',
        tone: 'supportive',
      },
      {
        label: 'Langsung masuk rapat, ganti nanti setelah selesai.',
        outcome:
          'Kadang memang tidak sempat. Tapi rapat bisa molor. Mengganti sebelum kegiatan panjang membantu kamu lebih tenang — dan izin sebentar ke toilet juga hal yang wajar.',
        tone: 'reflective',
      },
    ],
    takeaway: 'Ganti sebelum kegiatan panjang dimulai, bukan setelahnya.',
  },
  {
    id: 'salsa-malu',
    title: 'Salsa dan Rasa Malu',
    character: 'Salsa, kelas 10',
    setting: 'Sekolah',
    stages: ['remaja-awal', 'pelajar'],
    color: 'sun',
    scenes: [
      'Salsa merasa malu kalau teman laki-laki melihatnya membawa pembalut ke toilet.',
      'Karena itu, ia sering menunda ganti pembalut sampai pulang.',
      'Suatu hari, sahabatnya, Mei, memperhatikan Salsa terlihat tidak nyaman.',
    ],
    question: 'Apa yang bisa membantu Salsa?',
    choices: [
      {
        label: 'Ngobrol dengan Mei dan memakai pouch kecil yang tidak mencolok.',
        outcome:
          'Mei bilang ia juga pernah merasa begitu. Mereka sepakat saling menemani ke toilet. Salsa sadar menstruasi itu normal — tidak ada yang perlu dimalukan.',
        tone: 'supportive',
      },
      {
        label: 'Tetap diam dan menunda sampai pulang.',
        outcome:
          'Rasa malu itu valid dan banyak dialami. Tapi kamu berhak merasa nyaman. Mulai dari bercerita ke satu orang yang dipercaya bisa membuat langkah berikutnya terasa lebih ringan.',
        tone: 'reflective',
      },
    ],
    takeaway: 'Menstruasi itu normal. Kenyamananmu lebih penting dari rasa malu.',
  },
  {
    id: 'aira-prioritas',
    title: 'Aira Belajar Memprioritaskan Diri',
    character: 'Aira, 19 tahun, kuliah sambil kerja paruh waktu',
    setting: 'Kampus & kafe',
    stages: ['pelajar', 'dewasa-muda'],
    color: 'lavender',
    scenes: [
      'Aira terbiasa mendahulukan tugas dan pekerjaan dibanding dirinya sendiri.',
      'Ia merasa mengganti pembalut "bisa nanti saja".',
      'Malam ini ia membaca tentang Teman 4 Jam.',
    ],
    question: 'Apa yang bisa Aira lakukan mulai besok?',
    choices: [
      {
        label: 'Menganggap ganti pembalut sebagai bagian dari jadwalnya, seperti makan dan minum.',
        outcome:
          'Aira menambahkan "ganti pembalut" ke jeda kerjanya. Ternyata cukup 5 menit, dan ia merasa lebih segar melayani pelanggan.',
        tone: 'supportive',
      },
      {
        label: 'Tetap mendahulukan pekerjaan dulu.',
        outcome:
          'Kerja keras itu hebat. Tapi merawat diri bukan berarti malas. Lima menit untuk dirimu sendiri justru membantumu tetap nyaman bekerja.',
        tone: 'reflective',
      },
    ],
    takeaway: 'Peduli diri bukan egois — itu bagian dari tetap produktif.',
  },
];

export const CAMPAIGN_VIDEO = {
  /** Isi `src` dengan path file video (mis. '/video/teman-4-jam.mp4') setelah video final tersedia. */
  src: null as string | null,
  captionsSrc: null as string | null, // file .vtt berbahasa Indonesia
  poster: null as string | null,
  title: 'Video kampanye: "Jangan Tunggu Penuh"',
  transcript: [
    '[Suara alarm lembut berbunyi]',
    'Narator: Sibuk itu biasa. Sekolah, kuliah, kerja — semua butuh perhatian.',
    'Narator: Tapi tubuhmu juga butuh perhatian.',
    'Narator: Jangan tunggu pembalut terasa penuh.',
    'Narator: Jadikan sekitar setiap 4 jam sebagai pengingat untuk peduli diri.',
    'Teks di layar: Teman 4 Jam — Jangan Tunggu Penuh, Yuk Peduli Setiap 4 Jam.',
  ],
};
