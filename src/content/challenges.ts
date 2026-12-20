export interface Challenge {
  id: string;
  title: string;
  description: string;
  steps: string[];
  link?: { to: string; label: string };
  emoji: string;
  kap: 'Knowledge' | 'Attitude' | 'Practice';
}

/**
 * Tantangan bersifat dukungan motivasional — bukan alat pembuktian kepatuhan.
 * Tidak ada streak, hukuman, atau peringkat.
 */
export const CHALLENGES: Challenge[] = [
  {
    id: 'peduli-diri',
    title: 'Hari Ini Aku Peduli Diri',
    description: 'Luangkan satu momen untuk bertanya ke diri sendiri: "Apa yang bikin aku nyaman hari ini?"',
    steps: ['Tarik napas sebentar.', 'Cek kenyamananmu.', 'Lakukan satu hal kecil untuk dirimu — termasuk ganti pembalut tepat waktu.'],
    emoji: '💜',
    kap: 'Attitude',
  },
  {
    id: 'care-kit',
    title: 'Siapkan Period Care Kit',
    description: 'Siapkan pouch kecil supaya mengganti pembalut di luar rumah jadi lebih mudah.',
    steps: ['Pilih pouch atau tas kecil.', 'Isi pembalut, tisu, dan kantong kecil.', 'Simpan di tas sekolah/kuliah/kerja.'],
    link: { to: '/tips', label: 'Lihat isi kit' },
    emoji: '👝',
    kap: 'Practice',
  },
  {
    id: 'kenali-tanda',
    title: 'Kenali Tanda Harus Mengganti Pembalut',
    description: 'Pelajari kapan pembalut perlu diganti lebih awal dari 4 jam.',
    steps: ['Baca daftar "ganti lebih awal".', 'Ingat tiga tanda: basah, penuh, tidak nyaman.'],
    link: { to: '/kenapa-4-jam', label: 'Pelajari tandanya' },
    emoji: '🔍',
    kap: 'Knowledge',
  },
  {
    id: 'coba-pengingat',
    title: 'Coba Pengingat 4 Jam',
    description: 'Nyalakan pengingat saat memakai pembalut baru dan lihat apakah terasa membantu.',
    steps: ['Buka halaman Pengingat.', 'Tekan "Mulai Pengingat".', 'Tekan "Sudah Ganti" setelah mengganti.'],
    link: { to: '/pengingat', label: 'Buka pengingat' },
    emoji: '⏰',
    kap: 'Practice',
  },
  {
    id: 'kuis',
    title: 'Selesaikan Kuis Mitos atau Fakta',
    description: 'Uji pemahamanmu dengan 8 pernyataan seputar mengganti pembalut.',
    steps: ['Jawab semua pertanyaan.', 'Baca penjelasan di setiap jawaban.'],
    link: { to: '/mitos-fakta', label: 'Mulai kuis' },
    emoji: '🧠',
    kap: 'Knowledge',
  },
  {
    id: 'cerita',
    title: 'Bagikan Cerita ke Teman',
    description: 'Ajak satu teman yang kamu percaya ngobrol santai soal menstruasi atau tunjukkan website ini.',
    steps: ['Pilih teman yang kamu percaya.', 'Ceritakan satu hal yang kamu pelajari.'],
    link: { to: '/cerita', label: 'Baca cerita dulu' },
    emoji: '🤝',
    kap: 'Attitude',
  },
];
