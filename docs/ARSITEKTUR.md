# Arsitektur & Sistem Desain — Teman 4 Jam

Dokumen Tahap 1 (desain sistem). Berisi sitemap, user journey, arsitektur komponen, design tokens, dan kebutuhan fitur.

## 1. Sitemap

```
/                     Beranda
├── /kenali           Kenali Menstruasi (modul edukasi MKM)
├── /kenapa-4-jam     Kenapa Sekitar 4 Jam? (pesan utama + timeline 0–4 jam)
├── /pengingat        Pengingat Ganti Pembalut (timer lokal + notifikasi opsional)
├── /mitos-fakta      Kuis Mitos atau Fakta?
├── /tips             Tips Saat Beraktivitas (berbasis situasi)
├── /tantangan        Tantangan Peduli Diri (mini-challenge)
├── /cerita           Ruang Cerita & Edukasi (cerita interaktif fiktif + slot video)
├── /evaluasi         Evaluasi Kampanye (Likert 1–5, diproses lokal)
├── /tentang          Tentang Kampanye & Sumber (KAP, Fogg, referensi)
├── /privasi          Privasi & Data Lokal (penjelasan + hapus data)
└── *                 404
```

## 2. User journey utama

```mermaid
flowchart LR
  A[Beranda] --> B[Mengenali masalah<br/>cuplikan survei awal]
  B --> C[Mempelajari informasi<br/>Kenali Menstruasi]
  C --> D[Menemukan manfaat<br/>Kenapa ~4 Jam]
  D --> E[Interaksi<br/>Kuis, Cerita, Tips]
  E --> F[Mencoba pengingat]
  F --> G[Dorongan positif<br/>Tantangan Peduli Diri]
  G --> H[Evaluasi sukarela]
```

Setiap halaman diakhiri **NextStep** (CTA kontekstual) yang mengarahkan ke langkah berikutnya dalam alur ini — penerapan *Prompt* (Fogg).

## 3. Pemetaan kerangka perilaku ke fitur

| Kerangka | Elemen | Implementasi di website |
|---|---|---|
| KAP | Knowledge | Kartu edukasi, perbandingan produk, langkah cuci tangan & membuang pembalut, timeline 0–4 jam |
| KAP | Attitude | Copy positif berbasis self-care, cerita fiktif relatable, mascot "Temi", tidak menghakimi |
| KAP | Practice | Kuis situasional, tips per aktivitas, pengingat sukarela, tantangan |
| Fogg | Motivation | Pesan kenyamanan & peduli diri, apresiasi tantangan |
| Fogg | Ability | Langkah singkat, checklist period care kit, tips realistis termasuk kondisi terbatas |
| Fogg | Prompt | Pengingat + notifikasi opsional, pil countdown global di header, CTA kontekstual |

## 4. Arsitektur komponen

```
src/
├── config/campaign.ts        Nama, tagline, flag tampilan status konten (mudah diganti)
├── content/                  Seluruh copy & data (terpisah dari UI)
│   ├── references.ts         Daftar sumber + status verifikasi
│   ├── survey.ts             Temuan survei awal + konteks sampel
│   ├── education.ts          Modul Kenali Menstruasi
│   ├── whyFourHours.ts       Timeline & aliran
│   ├── myths.ts              Kuis mitos/fakta
│   ├── tips.ts               Tips per situasi
│   ├── challenges.ts         Tantangan
│   ├── stories.ts            Cerita interaktif
│   ├── evaluation.ts         Butir Likert
│   └── types.ts              ContentStatus: final | prototype | needs-verification
├── lib/
│   ├── storage.ts            Wrapper localStorage ber-prefix `t4j:` + hapus semua
│   ├── timer.ts              Logika timer murni (berbasis timestamp, teruji)
│   └── notifications.ts      Notification API opt-in
├── hooks/                    useLocalStorage, useLifeStage, useDocumentTitle
├── context/ReminderContext   Status pengingat global (tick, notifikasi, modal waktu ganti)
├── components/
│   ├── layout/               Layout, Header, MobileNav, Footer, SkipLink, ScrollToTop
│   ├── ui/                   Button, Card, Badge, StatusBadge, PageHeader, Section,
│   │                         ProgressBar, ProgressRing, Callout, SourceList, NextStep,
│   │                         Celebration, StageSelector, Disclosure
│   └── illustrations/        SVG orisinal: Mascot (Temi), HeroIllustration, KitIllustration, dll.
└── pages/                    Satu file per rute
```

## 5. Design tokens

| Token | Nilai | Penggunaan |
|---|---|---|
| `lavender` | #AD8BD5 | Aksen dekoratif, ilustrasi (bukan untuk teks) |
| `grape` (ungu utama) | #744AA3 | Tombol utama, link, heading aksen (kontras 6,6:1 di atas putih hangat) |
| `grape-dark` | #5A3785 | Hover/pressed |
| `blush` (pink pastel) | #F9D9E8 | Latar kartu, highlight |
| `mint` | #CDEEE5 | Latar kartu positif/sukses |
| `cream` (putih hangat) | #FFFCFA | Latar halaman |
| `ink` (teks gelap) | #30283B | Teks utama (kontras >13:1) |
| `ink-soft` | #5C5368 | Teks sekunder (kontras ≥7:1) |
| Font | Plus Jakarta Sans Variable (self-hosted) → system-ui | Semua teks |
| Radius | 12 / 20 / 28 px | Input / kartu / panel hero |
| Shadow | `soft` lembut keunguan | Kartu |

Semua animasi dibungkus `prefers-reduced-motion` (dinonaktifkan global di `index.css`).

## 6. Kebutuhan fitur (ringkas)

- **Pengingat**: mulai, sudah ganti (reset), jeda, lanjutkan, hentikan; interval 2/3/4 jam (default 4) + mode demo 1 menit; berbasis timestamp sehingga akurat setelah reload; notifikasi opt-in hanya ketika tab terbuka; modal pesan positif; hapus data.
- **Kuis**: 8 pernyataan, umpan balik benar/kurang tepat, penjelasan, referensi, lanjut, skor akhir yang suportif.
- **Tantangan**: 6 tantangan, tandai/ batalkan, progres, animasi apresiasi, tanpa streak/hukuman.
- **Evaluasi**: 10 butir Likert 1–5 (5 dimensi), jawaban hanya di memori, ringkasan & terima kasih.
- **Privasi**: tanpa login, tanpa analytics, tanpa font/CDN pihak ketiga, data lokal terdokumentasi & bisa dihapus.
