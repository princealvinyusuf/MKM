import { ExternalLink, BookOpen, Brain, Sparkles, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/ui/Page';
import { Card, Section, SectionHeading, Callout } from '../components/ui/Card';
import { StatusBadge, Badge } from '../components/ui/Badge';
import { Mascot } from '../components/illustrations/Mascot';
import { campaign } from '../config/campaign';
import { REFERENCES } from '../content/references';
import { SURVEY, formatPercent } from '../content/survey';

export default function Tentang() {
  const healthRefs = REFERENCES.filter((r) => r.kind === 'kesehatan');
  const theoryRefs = REFERENCES.filter((r) => r.kind === 'teori');
  const researchRefs = REFERENCES.filter((r) => r.kind === 'penelitian');

  return (
    <>
      <PageHeader
        eyebrow="Tentang Kampanye"
        title={`Tentang ${campaign.name} & Sumber`}
        description="Latar belakang kampanye sosial, pendekatan perubahan perilaku, serta daftar rujukan yang dapat ditelusuri."
        illustration={<Mascot mood="happy" />}
        tone="lavender"
      />

      {/* LATAR BELAKANG & TUJUAN */}
      <Section labelledBy="latar-title">
        <SectionHeading id="latar-title" eyebrow="Latar belakang" title="Menjembatani tahu dan melakukan" />
        <div className="grid gap-4 md:grid-cols-2">
          <Card tone="white">
            <h3 className="text-lg font-extrabold">Fokus penelitian & kampanye</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">
              Kampanye ini dirancang berdasarkan judul penelitian:{' '}
              <strong className="text-ink">
                “Perancangan Kampanye Sosial tentang Kebiasaan Mengganti Pembalut Setiap 4 Jam sebagai Upaya Manajemen Kebersihan
                Menstruasi bagi Perempuan Usia 10–24 Tahun di Kota Batam.”
              </strong>
            </p>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Fokus intervensi adalah membentuk sikap positif dan memperkuat motivasi agar mengganti pembalut secara teratur menjadi
              rutinitas yang nyaman — bukan sekadar menambah pengetahuan.
            </p>
          </Card>

          <Card tone="lavender">
            <h3 className="text-lg font-extrabold">Sasaran & temuan survei awal</h3>
            <p className="mt-2 text-sm text-ink-soft">
              Sasaran utama: <strong className="text-ink">{campaign.audience} di {campaign.city}</strong> yang telah mengalami menstruasi
              dan menggunakan pembalut.
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-ink">
              {SURVEY.stats.map((s) => (
                <li key={s.id}>
                  • <strong>{formatPercent(s.value)}</strong> {s.label}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-soft">
              Sampel awal: {SURVEY.sampleSize} responden ({SURVEY.period}). {SURVEY.caveat}
            </p>
          </Card>
        </div>

        <Callout type="important" title="Bukan pengganti konsultasi tenaga kesehatan" className="mt-5">
          Website ini bersifat <strong>edukatif</strong> dan tidak menggantikan konsultasi, diagnosis, atau penanganan tenaga kesehatan.
          Kampanye ini juga tidak mengklaim telah terbukti mengubah kebiasaan jangka panjang atau mencegah penyakit tertentu tanpa
          evaluasi yang memadai.
        </Callout>
      </Section>

      {/* KERANGKA PERUBAHAN PERILAKU */}
      <Section className="!pt-0" labelledBy="kerangka-title">
        <SectionHeading
          id="kerangka-title"
          eyebrow="Pendekatan perilaku"
          title="Dua kerangka utama di balik website ini"
          description="Bukan hanya teori — keduanya diterapkan langsung pada fitur dan alur pengalaman pengguna."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Card tone="mint">
            <div className="flex items-center gap-2 font-extrabold text-mint-dark">
              <Brain aria-hidden className="size-5" /> Knowledge, Attitude, Practice (KAP)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              <li>
                <strong className="text-ink">Knowledge:</strong> kartu edukasi MKM, perbandingan produk, timeline 0–4 jam, dan kuis mitos
                atau fakta.
              </li>
              <li>
                <strong className="text-ink">Attitude:</strong> komunikasi positif berbasis kenyamanan & peduli diri, cerita fiktif yang
                relatable, tanpa menakut-nakuti atau menghakimi.
              </li>
              <li>
                <strong className="text-ink">Practice:</strong> tips praktis sesuai situasi, period care kit, pengingat 4 jam sukarela,
                dan tantangan ringan.
              </li>
            </ul>
          </Card>

          <Card tone="blush">
            <div className="flex items-center gap-2 font-extrabold text-coral-dark">
              <Sparkles aria-hidden className="size-5" /> Fogg Behavior Model (B = MAP)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              <li>
                <strong className="text-ink">Motivation:</strong> menghubungkan kebiasaan ganti pembalut dengan rasa nyaman, segar, dan
                peduli diri.
              </li>
              <li>
                <strong className="text-ink">Ability:</strong> memecah langkah menjadi sederhana (kit kecil, panduan 5 langkah, tips di
                kondisi terbatas).
              </li>
              <li>
                <strong className="text-ink">Prompt:</strong> pengingat 4 jam sukarela, pil countdown di header, notifikasi opt-in, serta
                ajakan langkah berikutnya di tiap halaman.
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* SUMBER INFORMASI */}
      <Section id="sumber" className="!pt-0" labelledBy="sumber-title">
        <SectionHeading
          id="sumber-title"
          eyebrow="Referensi"
          title="Sumber informasi & status verifikasi"
          description="Setiap informasi kesehatan penting diberi sumber yang dapat ditelusuri dan ditandai untuk ditinjau oleh tenaga kesehatan sebelum publikasi."
        />

        <div className="mb-5 flex flex-wrap gap-2">
          <Badge tone="mint">Final: disetujui tim</Badge>
          <Badge tone="sun">Prototipe: konten kreatif/ilustratif</Badge>
          <Badge tone="blush">
            <ShieldAlert aria-hidden className="size-3.5" /> Perlu verifikasi ahli: wajib ditinjau tenaga kesehatan
          </Badge>
        </div>

        <div className="space-y-6">
          {[
            { title: 'Rujukan kesehatan & MKM', list: healthRefs },
            { title: 'Rujukan kerangka perilaku', list: theoryRefs },
            { title: 'Survei awal kampanye', list: researchRefs },
          ].map((group) => (
            <Card key={group.title} tone="white">
              <h3 className="flex items-center gap-2 text-lg font-extrabold">
                <BookOpen aria-hidden className="size-5 text-grape" />
                {group.title}
              </h3>
              <ul className="mt-4 divide-y divide-ink/5">
                {group.list.map((r) => (
                  <li key={r.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        {r.url ? (
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-ink underline decoration-lavender underline-offset-2 hover:text-grape"
                          >
                            {r.title}
                            <ExternalLink aria-hidden className="ml-1 inline size-3.5" />
                            <span className="sr-only"> (membuka tab baru)</span>
                          </a>
                        ) : (
                          <span className="font-bold text-ink">{r.title}</span>
                        )}
                        <p className="text-sm text-ink-soft">
                          {r.publisher} · {r.year}
                        </p>
                        {r.note && <p className="mt-1 text-xs text-ink-soft">{r.note}</p>}
                      </div>
                      <StatusBadge status={r.status} />
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
