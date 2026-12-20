/**
 * Konfigurasi identitas kampanye.
 * Nama & tagline masih usulan kreatif — ubah di sini, seluruh website ikut berubah.
 */
export const campaign = {
  name: 'Teman 4 Jam',
  shortName: 'T4J',
  tagline: 'Jangan Tunggu Penuh, Yuk Peduli Setiap 4 Jam.',
  mascotName: 'Temi',
  city: 'Kota Batam',
  audience: 'perempuan usia 10–24 tahun',
  /** Interval acuan kampanye (jam). Bukan aturan medis mutlak. */
  referenceHours: 4,
  /**
   * Tampilkan penanda status konten (Final / Prototipe / Perlu verifikasi) di UI.
   * Biarkan `true` selama masa tinjauan ahli. Ubah ke `false` setelah seluruh konten diverifikasi.
   */
  showContentStatus: true,
  /** Penyelenggara — isi setelah mendapat izin. Jangan masukkan identitas peneliti/ responden tanpa izin. */
  organizer: 'Tim Kampanye Teman 4 Jam (data penyelenggara akan dilengkapi)',
  contact: null as string | null,
  year: 2026,
} as const;
