# Teman 4 Jam — Website Kampanye Sosial Manajemen Kebersihan Menstruasi

Website kampanye sosial interaktif berbasis React + TypeScript + Vite + Tailwind CSS untuk mendukung penelitian:

> *"Perancangan Kampanye Sosial tentang Kebiasaan Mengganti Pembalut Setiap 4 Jam sebagai Upaya Manajemen Kebersihan Menstruasi bagi Perempuan Usia 10–24 Tahun di Kota Batam."*

Tagline usulan: **"Jangan Tunggu Penuh, Yuk Peduli Setiap 4 Jam."**
(Nama kampanye, tagline, nama mascot, dan penanda status konten dapat diubah dengan mudah di `src/config/campaign.ts`.)

---

## Fitur Utama

1. **Beranda (`/`)** — Komunikasi visual inti dalam 5 detik pertama, cuplikan temuan survei awal beserta konteks sampel terbatas (`n = 57`), pemilih tahap kehidupan (tanpa meminta tanggal lahir/usia), alur KAP, preview edukasi, kuis, tantangan, dan CTA pengingat.
2. **Kenali Menstruasi (`/kenali`)** — Kartu edukasi MKM dengan opsi bahasa lebih sederhana, perbandingan jenis produk menstruasi (menegaskan acuan 4 jam hanya untuk pembalut), langkah mencuci tangan, dan cara membuang pembalut sekali pakai.
3. **Kenapa Sekitar 4 Jam? (`/kenapa-4-jam`)** — Timeline interaktif 0–4 jam (edukatif, bukan klaim biologis mutlak), perbandingan berdasarkan aliran menstruasi, dan tanda kapan perlu mengganti lebih awal.
4. **Pengingat Ganti Pembalut (`/pengingat`)** — Timer manual (default 4 jam, opsi 3 jam, 2 jam, dan mode demo 1 menit) berbasis timestamp sehingga tetap akurat setelah halaman dimuat ulang. Dilengkapi tombol **Mulai Pengingat**, **Sudah Ganti**, **Jeda/Lanjutkan**, **Hentikan Pengingat**, notifikasi browser opt-in (dengan penjelasan jujur bahwa notifikasi tidak berjalan saat tab/browser ditutup), pesan positif saat waktu tiba, dan tombol hapus semua data lokal.
5. **Mitos atau Fakta? (`/mitos-fakta`)** — Kuis interaktif 8 pernyataan dengan indikator benar/kurang tepat, penjelasan edukatif yang tidak menyalahkan, referensi, dan ringkasan akhir.
6. **Tips Saat Beraktivitas (`/tips`)** — Panduan berbasis situasi (sekolah, kuliah, bekerja, bepergian, olahraga/kegiatan panjang), daftar *Period Care Kit*, serta tips empatik untuk kondisi fasilitas terbatas tanpa menyalahkan individu.
7. **Tantangan Peduli Diri (`/tantangan`)** — 6 mini-challenge motivasional dengan progress bar dan animasi apresiasi, tanpa sistem streak atau hukuman.
8. **Ruang Cerita & Edukasi (`/cerita`)** — 5 cerita fiktif interaktif (diberi label ilustrasi, bukan testimoni nyata) serta ruang slot video kampanye pendek dengan transkrip/subtitle.
9. **Evaluasi Kampanye (`/evaluasi`)** — Modul evaluasi sukarela skala Likert 1–5 (5 dimensi: pemahaman, sikap, motivasi, kemudahan, desain). Jawaban diproses 100% secara lokal di memori browser tanpa dikirim ke server.
10. **Tentang Kampanye & Sumber (`/tentang`)** — Latar belakang, penerapan KAP & Fogg Behavior Model, daftar sumber yang dapat ditelusuri, dan status verifikasi konten.
11. **Privasi & Data Lokal (`/privasi`)** — Penjelasan transparan data lokal non-sensitif yang disimpan di `localStorage` (`t4j:*`) serta tombol untuk menghapus seluruh data lokal.

---

## Teknologi & Prinsip Privasi

- **Stack**: React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide Icons, `@fontsource-variable/plus-jakarta-sans` (self-hosted, tanpa request font ke pihak ketiga).
- **Tanpa backend & tanpa akun**: Seluruh fitur berjalan di sisi klien.
- **Privacy by design**: Tidak ada external analytics, pixel iklan, atau pengiriman data kesehatan ke server.
- **Aksesibilitas**: Mendukung navigasi keyboard, `skip-to-content`, kontras warna terukur, semantik ARIA, dan `prefers-reduced-motion`.
- **PWA opsional**: Dilengkapi `public/manifest.webmanifest` dan `public/sw.js` untuk caching aset statis di build produksi.

---

## Cara Menjalankan Secara Lokal

Prasyarat: **Node.js 20+** dan npm.

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan (development)
npm run dev

# 3. Jalankan pemeriksaan tipe TypeScript
npm run typecheck

# 4. Jalankan pengujian otomatis (Vitest + Testing Library)
npm run test

# 5. Build untuk produksi
npm run build

# 6. Pratinjau hasil build produksi secara lokal
npm run preview
```

> Catatan untuk Windows PowerShell apabila kebijakan eksekusi memblokir `npm.ps1`: gunakan `npm.cmd` (misalnya `npm.cmd run dev`, `npm.cmd run build`).

---

## Panduan Deployment (Static Hosting HTTPS)

Hasil perintah `npm run build` tersimpan di folder `dist/`. Proyek ini sudah menyertakan konfigurasi SPA fallback untuk berbagai penyedia static hosting gratis melalui HTTPS:

- **Cloudflare Workers & Pages**: Build command `npm run build`, deploy command `npx wrangler deploy`. File `wrangler.jsonc` sudah mengatur `assets.directory = "./dist"` dan `not_found_handling = "single-page-application"` agar rute SPA berjalan tanpa error `_redirects`.
- **Netlify**: Hubungkan repository; file `netlify.toml` sudah mengatur build command, folder `dist`, dan redirect SPA.
- **Vercel**: Impor repository dengan build command `npm run build` dan output directory `dist`. File `vercel.json` sudah mengatur rewrite SPA.
- **GitHub Pages**: Script `scripts/postbuild.mjs` otomatis membuat `dist/404.html` sebagai fallback SPA. Jika di-deploy ke sub-path (mis. `username.github.io/repo/`), sesuaikan `base` di `vite.config.ts` dan `basename` pada `BrowserRouter`.

---

## Daftar Periksa Sebelum Publikasi

1. **Verifikasi konten kesehatan oleh ahli**: Tinjau semua konten dan rujukan bertanda **Perlu verifikasi ahli** di `src/content/references.ts`, `src/content/education.ts`, `src/content/whyFourHours.ts`, `src/content/myths.ts`, dan `src/content/tips.ts` bersama tenaga kesehatan. Lengkapi tautan spesifik pedoman Kemenkes RI.
2. **Konfirmasi data survei awal**: Pastikan angka dan konteks sampel (`src/content/survey.ts`) sesuai naskah final yang telah disetujui.
3. **Finalisasi identitas kampanye**: Perbarui nama, tagline, nama penyelenggara, dan (setelah tinjauan ahli selesai) ubah `showContentStatus` di `src/config/campaign.ts`.
4. **Video kampanye**: Tambahkan file video `.mp4` dan subtitle `.vtt` bahasa Indonesia di `public/video/`, lalu isi `src` dan `captionsSrc` pada `CAMPAIGN_VIDEO` di `src/content/stories.ts`.
5. **Pengumpulan data evaluasi (opsional di masa depan)**: Modul `/evaluasi` saat ini hanya berjalan lokal. Jika kelak ingin mengumpulkan respons untuk penelitian, bangun alur persetujuan terpisah (*informed consent*, persetujuan orang tua/wali untuk peserta anak, serta penyimpanan data aman sesuai regulasi).
6. **Tidak memublikasikan data mentah**: Jangan memasukkan identitas peneliti (tanpa izin), identitas responden, atau naskah penelitian mentah ke repository publik.
