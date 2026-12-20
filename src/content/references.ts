import type { ContentStatus } from './types';

export interface Reference {
  id: string;
  title: string;
  publisher: string;
  year: string;
  url?: string;
  note?: string;
  /** Status tinjauan: apakah kesesuaian isi rujukan dengan klaim di website sudah ditinjau ahli. */
  status: ContentStatus;
  kind: 'kesehatan' | 'teori' | 'penelitian';
}

/**
 * Daftar rujukan. SEMUA rujukan kesehatan diberi status `needs-verification`
 * sampai tenaga kesehatan meninjau kesesuaian klaim di website dengan isi sumber,
 * serta memastikan tautan masih aktif.
 */
export const REFERENCES: Reference[] = [
  {
    id: 'unicef-mhh-2019',
    title: 'Guidance on Menstrual Health and Hygiene',
    publisher: 'UNICEF',
    year: '2019',
    url: 'https://www.unicef.org/documents/guidance-menstrual-health-and-hygiene',
    note: 'Panduan program kesehatan & kebersihan menstruasi, termasuk pengelolaan dan pembuangan produk.',
    status: 'needs-verification',
    kind: 'kesehatan',
  },
  {
    id: 'jmp-mhm',
    title: 'Menstrual health — WHO/UNICEF Joint Monitoring Programme (JMP)',
    publisher: 'WHO/UNICEF JMP',
    year: '2012 (definisi MKM), diperbarui berkala',
    url: 'https://washdata.org/monitoring/menstrual-health',
    note: 'Definisi MKM: bahan bersih untuk menampung darah menstruasi yang dapat diganti secara privat sesering yang diperlukan, sabun dan air, serta fasilitas pembuangan.',
    status: 'needs-verification',
    kind: 'kesehatan',
  },
  {
    id: 'hennegan-2021',
    title: 'Menstrual health: a definition for policy, practice, and research',
    publisher: 'Hennegan J, et al. — Sexual and Reproductive Health Matters, 29(1)',
    year: '2021',
    url: 'https://doi.org/10.1080/26410397.2021.1911618',
    note: 'Definisi kesehatan menstruasi yang mencakup aspek fisik, mental, dan sosial, termasuk bebas dari stigma.',
    status: 'needs-verification',
    kind: 'kesehatan',
  },
  {
    id: 'nhs-periods',
    title: 'Periods',
    publisher: 'NHS (National Health Service), Inggris',
    year: 'diakses 2026',
    url: 'https://www.nhs.uk/conditions/periods/',
    note: 'Informasi umum tentang menstruasi dan produk menstruasi.',
    status: 'needs-verification',
    kind: 'kesehatan',
  },
  {
    id: 'fda-tampons',
    title: 'The Facts on Tampons — and How to Use Them Safely',
    publisher: 'U.S. Food and Drug Administration (FDA)',
    year: 'diakses 2026',
    url: 'https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely',
    note: 'Anjuran penggunaan tampon (termasuk durasi pemakaian) berbeda dengan pembalut — dasar bahwa interval 4 jam kampanye tidak berlaku untuk semua produk.',
    status: 'needs-verification',
    kind: 'kesehatan',
  },
  {
    id: 'vaneijk-2019',
    title: 'Menstrual cup use, leakage, acceptability, safety, and availability: a systematic review and meta-analysis',
    publisher: 'van Eijk AM, et al. — The Lancet Public Health, 4(8)',
    year: '2019',
    url: 'https://doi.org/10.1016/S2468-2667(19)30111-2',
    note: 'Tinjauan sistematis tentang menstrual cup.',
    status: 'needs-verification',
    kind: 'kesehatan',
  },
  {
    id: 'cdc-handwashing',
    title: 'Clean Hands — About Handwashing',
    publisher: 'Centers for Disease Control and Prevention (CDC)',
    year: 'diakses 2026',
    url: 'https://www.cdc.gov/clean-hands/about/index.html',
    note: 'Langkah mencuci tangan dengan sabun dan air mengalir.',
    status: 'needs-verification',
    kind: 'kesehatan',
  },
  {
    id: 'kemenkes-ayosehat',
    title: 'Portal Ayo Sehat — materi kesehatan reproduksi remaja & kebersihan menstruasi',
    publisher: 'Kementerian Kesehatan Republik Indonesia',
    year: 'diakses 2026',
    url: 'https://ayosehat.kemkes.go.id',
    note: 'PERLU DILENGKAPI: tautan artikel/pedoman spesifik Kemenkes tentang frekuensi penggantian pembalut harus ditambahkan dan diverifikasi oleh tim.',
    status: 'needs-verification',
    kind: 'kesehatan',
  },
  {
    id: 'fogg-2009',
    title: 'A behavior model for persuasive design',
    publisher: 'Fogg BJ — Proceedings of the 4th International Conference on Persuasive Technology',
    year: '2009',
    url: 'https://doi.org/10.1145/1541948.1541999',
    status: 'final',
    kind: 'teori',
  },
  {
    id: 'who-kap-2008',
    title: 'Advocacy, communication and social mobilization for TB control: a guide to developing knowledge, attitude and practice surveys',
    publisher: 'World Health Organization',
    year: '2008',
    url: 'https://www.who.int/publications/i/item/9789241596176',
    note: 'Rujukan metodologis kerangka Knowledge, Attitude, Practice (KAP).',
    status: 'final',
    kind: 'teori',
  },
  {
    id: 'survei-awal-2026',
    title: 'Survei awal kebiasaan mengganti pembalut (n = 57)',
    publisher: 'Tim penelitian kampanye Teman 4 Jam — Kota Batam',
    year: '1–7 November 2026',
    note: 'Sampel terbatas perempuan 13–24 tahun; bukan statistik representatif seluruh perempuan di Kota Batam. Data mentah & identitas responden tidak dipublikasikan.',
    status: 'needs-verification',
    kind: 'penelitian',
  },
];

export function getReference(id: string): Reference | undefined {
  return REFERENCES.find((r) => r.id === id);
}

export function getReferences(ids: string[]): Reference[] {
  return ids.map(getReference).filter((r): r is Reference => Boolean(r));
}
