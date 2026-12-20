import { useState } from 'react';
import { Droplet, Sparkles, Clock, Heart, Package, Hand, Trash2, ChevronDown, Info } from 'lucide-react';
import { PageHeader, SourceList, NextStep } from '../components/ui/Page';
import { Card, Section, SectionHeading, Callout } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/Badge';
import { Mascot } from '../components/illustrations/Mascot';
import { HandsIllustration, KitIllustration } from '../components/illustrations/Scenes';
import { EDU_TOPICS, PRODUCTS, HANDWASH_STEPS, DISPOSAL_STEPS, type EduTopic } from '../content/education';
import { useLifeStage } from '../hooks/useLifeStage';

const ICONS: Record<EduTopic['icon'], typeof Droplet> = {
  droplet: Droplet,
  sparkles: Sparkles,
  clock: Clock,
  heart: Heart,
  package: Package,
  hand: Hand,
  trash: Trash2,
};

const TONES = ['bg-lavender-100 text-grape-dark', 'bg-blush text-coral-dark', 'bg-mint text-mint-dark'];

function StepList({ steps, label }: { steps: { title: string; text: string }[]; label: string }) {
  return (
    <ol aria-label={label} className="grid gap-3 sm:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-2xl bg-white p-4 shadow-soft ring-1 ring-ink/5 motion-safe:animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
          <span className="grid size-9 place-items-center rounded-full bg-grape text-sm font-extrabold text-white" aria-hidden>
            {i + 1}
          </span>
          <p className="mt-2 font-bold">
            <span className="sr-only">Langkah {i + 1}: </span>
            {s.title}
          </p>
          <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Kenali() {
  const { stage } = useLifeStage();
  const [simple, setSimple] = useState(stage === 'remaja-awal');
  const [openId, setOpenId] = useState<string | null>('apa-itu');

  return (
    <>
      <PageHeader
        eyebrow="Kenali Menstruasi"
        title="Kenalan dulu dengan menstruasi & MKM"
        description="Info singkat dan visual tentang menstruasi, Manajemen Kebersihan Menstruasi (MKM), dan cara merawat diri dengan nyaman."
        illustration={<Mascot mood="happy" />}
      >
        <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-white px-4 font-semibold shadow-soft ring-1 ring-ink/5">
          <input
            type="checkbox"
            className="size-5 accent-[var(--color-grape)]"
            checked={simple}
            onChange={(e) => setSimple(e.target.checked)}
          />
          Pakai bahasa lebih sederhana
        </label>
      </PageHeader>

      <Section labelledBy="topik-title">
        <SectionHeading id="topik-title" eyebrow="Kartu edukasi" title="6 hal penting" description="Ketuk kartu untuk melihat poin-poinnya." />
        <ul className="grid gap-4 md:grid-cols-2">
          {EDU_TOPICS.map((t, i) => {
            const Icon = ICONS[t.icon];
            const open = openId === t.id;
            return (
              <li key={t.id}>
                <Card as="article" className="h-full">
                  <div className="flex items-start gap-4">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${TONES[i % 3]}`}>
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <div className="flex-1">
                      <h3 className="text-lg font-extrabold">{t.title}</h3>
                      <p className="mt-1 text-ink-soft">{simple && t.summarySimple ? t.summarySimple : t.summary}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`topik-${t.id}`}
                    onClick={() => setOpenId(open ? null : t.id)}
                    className="mt-4 inline-flex min-h-10 items-center gap-1 rounded-full px-3 text-sm font-bold text-grape hover:bg-lavender-50"
                  >
                    {open ? 'Sembunyikan poin' : 'Lihat poin penting'}
                    <ChevronDown aria-hidden className={`size-4 transition ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <div id={`topik-${t.id}`} hidden={!open} className="mt-2">
                    <ul className="space-y-2">
                      {t.points.map((p) => (
                        <li key={p} className="flex gap-2 text-[0.95rem]">
                          <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-lavender" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <StatusBadge status={t.status} />
                    </div>
                    <SourceList refIds={t.refs} className="mt-3" />
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section className="!pt-0" labelledBy="produk-title">
        <SectionHeading
          id="produk-title"
          eyebrow="Jenis produk"
          title="Beda produk, beda cara pakai"
          description="Acuan sekitar 4 jam di kampanye ini khusus untuk pembalut. Produk lain mengikuti petunjuk produsen dan tenaga kesehatan."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCTS.map((p) => (
            <li key={p.id}>
              <Card tone={p.id === 'pembalut' ? 'lavender' : 'white'} className="flex h-full flex-col !p-5">
                {p.id === 'pembalut' && <span className="mb-2 self-start rounded-full bg-grape px-2.5 py-0.5 text-xs font-bold text-white">Fokus kampanye</span>}
                <h3 className="font-extrabold">{p.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.description}</p>
                <p className="mt-3 flex-1 rounded-xl bg-white/80 p-3 text-sm font-medium ring-1 ring-ink/5">
                  <Clock aria-hidden className="mr-1 inline size-4 text-grape" />
                  {p.changeGuide}
                </p>
                {p.note && <p className="mt-2 text-xs text-ink-soft">{p.note}</p>}
                <SourceList refIds={p.refs} className="mt-3" />
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="!pt-0" labelledBy="tangan-title">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <SectionHeading
            id="tangan-title"
            eyebrow="Kebersihan tangan"
            title="Cuci tangan sebelum & sesudah ganti pembalut"
            extra={<StatusBadge status="needs-verification" />}
          />
          <HandsIllustration className="hidden w-40 md:block" />
        </div>
        <StepList steps={HANDWASH_STEPS} label="Langkah mencuci tangan" />
        <Callout type="tip" className="mt-4" title="Area genital">
          Basuh dengan air bersih dari arah <strong>depan ke belakang</strong>, lalu keringkan dengan tisu atau handuk bersih sebelum
          memakai pembalut baru.
        </Callout>
        <SourceList refIds={['cdc-handwashing', 'unicef-mhh-2019']} className="mt-3" />
      </Section>

      <Section className="!pt-0" labelledBy="buang-title">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <SectionHeading
            id="buang-title"
            eyebrow="Membuang pembalut"
            title="Gulung, bungkus, buang — jangan ke kloset"
            extra={<StatusBadge status="needs-verification" />}
          />
          <KitIllustration className="hidden w-44 md:block" />
        </div>
        <StepList steps={DISPOSAL_STEPS} label="Langkah membuang pembalut" />
        <SourceList refIds={['unicef-mhh-2019']} className="mt-3" />
      </Section>

      <Section className="!pt-0">
        <Callout type="care" title="Kapan perlu bertanya ke tenaga kesehatan?">
          Bila kamu mengalami nyeri yang sangat mengganggu, darah sangat banyak, gatal atau iritasi yang tidak hilang, atau hal lain yang
          membuatmu khawatir — bicarakan dengan orang tua, guru UKS, atau tenaga kesehatan di puskesmas/klinik terdekat.
          <span className="mt-2 flex items-center gap-1 text-xs text-ink-soft">
            <Info aria-hidden className="size-3.5" /> Website ini bersifat edukatif, bukan pengganti konsultasi medis.
          </span>
        </Callout>
      </Section>

      <NextStep
        to="/kenapa-4-jam"
        title="Kenapa acuannya sekitar 4 jam?"
        text="Lihat timeline sederhana dan kapan perlu ganti lebih cepat."
        label="Lanjut belajar"
      />
    </>
  );
}
