import { useState } from 'react';
import { ShieldCheck, Trash2, CheckCircle2, Database } from 'lucide-react';
import { PageHeader } from '../components/ui/Page';
import { Card, Section, SectionHeading, Callout } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Mascot } from '../components/illustrations/Mascot';
import {
  STORAGE_DESCRIPTIONS,
  clearAllData,
  listStoredKeys,
  isStorageAvailable,
  type StorageKey,
} from '../lib/storage';
import { useReminder } from '../context/ReminderContext';

export default function Privasi() {
  const { stop } = useReminder();
  const [stored, setStored] = useState<string[]>(() => listStoredKeys());
  const [clearedCount, setClearedCount] = useState<number | null>(null);
  const storageOk = isStorageAvailable();

  const handleClear = () => {
    const count = clearAllData();
    stop();
    setStored(listStoredKeys());
    setClearedCount(count);
  };

  return (
    <>
      <PageHeader
        eyebrow="Privacy by Design"
        title="Privasi & Data Lokal"
        description="Website ini dirancang khusus agar aman untuk remaja dan anak: tanpa akun, tanpa pelacak, dan tidak mengumpulkan data kesehatan reproduksi pribadi."
        illustration={<Mascot mood="calm" />}
        tone="mint"
      />

      <Section labelledBy="prinsip-title">
        <SectionHeading id="prinsip-title" eyebrow="Prinsip privasi" title="Yang TIDAK kami kumpulkan" />
        <Card tone="mint">
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              'Tidak mewajibkan pendaftaran atau login.',
              'Tidak meminta nama, email, nomor telepon, atau tanggal lahir.',
              'Tidak merekam tanggal menstruasi, siklus, atau riwayat kesehatan pribadi.',
              'Tidak memakai external analytics, pixel iklan, atau pelacak lintas situs.',
              'Tidak mengirim jawaban kuis, tantangan, atau evaluasi ke server mana pun.',
              'Izin notifikasi browser sepenuhnya opsional (opt-in).',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-mint-dark" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      <Section className="!pt-0" labelledBy="local-title">
        <SectionHeading
          id="local-title"
          eyebrow="Penyimpanan lokal"
          title="Apa yang disimpan di perangkatmu?"
          description="Untuk membuat fitur pengingat dan preferensi tetap berfungsi saat halaman dimuat ulang, website menyimpan data non-sensitif di localStorage browsermu saja."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {(Object.entries(STORAGE_DESCRIPTIONS) as [StorageKey, string][]).map(([key, desc]) => {
            const active = stored.includes(key);
            return (
              <Card key={key} tone="white">
                <div className="flex items-center justify-between gap-2">
                  <code className="rounded-lg bg-lavender-50 px-2.5 py-1 text-xs font-bold text-grape">t4j:{key}</code>
                  <span className={`text-xs font-bold ${active ? 'text-mint-dark' : 'text-ink-soft'}`}>
                    {active ? 'Tersimpan saat ini' : 'Kosong'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink-soft">{desc}</p>
              </Card>
            );
          })}
        </div>

        <Card tone="blush" className="mt-6 !p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-extrabold">
                <Database aria-hidden className="size-5 text-coral-dark" />
                Hapus semua data lokal
              </h3>
              <p className="mt-1 text-sm text-ink-soft">
                {storageOk
                  ? stored.length > 0
                    ? `Saat ini ada ${stored.length} item tersimpan di browser ini.`
                    : 'Saat ini tidak ada data lokal yang tersimpan.'
                  : 'Penyimpanan lokal sedang tidak tersedia di browser ini.'}
              </p>
            </div>
            <Button variant="danger" onClick={handleClear} icon={<Trash2 aria-hidden className="size-4" />}>
              Hapus Semua Data Lokal
            </Button>
          </div>
          {clearedCount !== null && (
            <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-mint-dark" role="status">
              <CheckCircle2 aria-hidden className="size-4" />
              Selesai! {clearedCount > 0 ? `${clearedCount} item data lokal telah dihapus.` : 'Tidak ada data yang perlu dihapus.'}
            </p>
          )}
        </Card>

        <Callout type="info" className="mt-5" title="Untuk pengembangan penelitian di masa depan">
          Jika website ini kelak digunakan untuk mengumpulkan respons penelitian resmi, mekanisme pengumpulan data harus dibangun secara
          terpisah dengan pemberitahuan privasi yang jelas, persetujuan (serta persetujuan orang tua/wali untuk peserta anak), dan
          pengelolaan data sesuai ketentuan yang berlaku.
        </Callout>
      </Section>
    </>
  );
}
