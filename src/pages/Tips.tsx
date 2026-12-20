import { useEffect, useState } from 'react';
import { School, GraduationCap, Briefcase, Bus, Dumbbell, Check, HeartHandshake } from 'lucide-react';
import { PageHeader, SourceList, NextStep } from '../components/ui/Page';
import { Card, Section, SectionHeading } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/Badge';
import { StageSelector } from '../components/ui/StageSelector';
import { KitIllustration } from '../components/illustrations/Scenes';
import { SITUATIONS, LIMITED_ACCESS_TIPS, CARE_KIT, type Situation } from '../content/tips';
import { useLifeStage } from '../hooks/useLifeStage';

const ICONS: Record<Situation['icon'], typeof School> = {
  school: School,
  graduation: GraduationCap,
  briefcase: Briefcase,
  bus: Bus,
  dumbbell: Dumbbell,
};

export default function Tips() {
  const { stage } = useLifeStage();
  const defaultId = stage === 'dewasa-muda' ? 'kuliah' : 'sekolah';
  const [selectedId, setSelectedId] = useState(defaultId);

  useEffect(() => {
    if (stage === 'dewasa-muda') setSelectedId('kuliah');
    else if (stage === 'remaja-awal' || stage === 'pelajar') setSelectedId('sekolah');
  }, [stage]);

  const active = SITUATIONS.find((s) => s.id === selectedId) ?? SITUATIONS[0];

  return (
    <>
      <PageHeader
        eyebrow="Tips Praktis"
        title="Tips Saat Beraktivitas"
        description="Pilih situasimu untuk melihat langkah sederhana agar mengganti pembalut tetap terasa mudah di tengah kesibukan."
        illustration={<KitIllustration />}
        tone="lavender"
      />

      <Section labelledBy="pilih-situasi-title">
        <Card tone="white" className="mb-8 !p-5">
          <StageSelector compact />
        </Card>

        <SectionHeading
          id="pilih-situasi-title"
          eyebrow="Pilih situasi"
          title="Lagi di mana hari ini?"
          extra={<StatusBadge status={active.status} />}
        />

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Situasi aktivitas">
          {SITUATIONS.map((sit) => {
            const Icon = ICONS[sit.icon];
            const isSelected = sit.id === active.id;
            return (
              <button
                key={sit.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(sit.id)}
                className={`inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-bold transition ${
                  isSelected
                    ? 'bg-grape text-white shadow-soft'
                    : 'bg-white text-ink-soft ring-1 ring-ink/10 hover:bg-lavender-50 hover:text-ink'
                }`}
              >
                <Icon aria-hidden className="size-4" />
                {sit.label}
              </button>
            );
          })}
        </div>

        <Card tone="lavender" className="mt-5 !p-6 sm:!p-7" role="tabpanel">
          <h3 className="text-xl font-extrabold">{active.label}</h3>
          <p className="mt-1 text-ink-soft">{active.intro}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {active.tips.map((t) => (
              <li key={t.title} className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-ink/5">
                <p className="font-extrabold text-grape">{t.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{t.text}</p>
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      {/* PERIOD CARE KIT */}
      <Section className="!pt-0" labelledBy="kit-title">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              id="kit-title"
              eyebrow="Bawa di tas"
              title="Isi Period Care Kit sederhana"
              description="Menyiapkan pouch kecil membuat kamu lebih tenang saat perlu mengganti pembalut di luar rumah."
            />
            <KitIllustration className="mx-auto w-48 md:mx-0" />
          </div>
          <Card tone="mint">
            <ul className="space-y-3">
              {CARE_KIT.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl bg-white/80 px-4 py-3 font-semibold ring-1 ring-mint">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint-dark text-white">
                    <Check aria-hidden className="size-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* KONDISI TERBATAS — TANPA MENYALAHKAN INDIVIDU */}
      <Section className="!pt-0" labelledBy="limited-title">
        <Card tone="blush" className="!p-6 sm:!p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="limited-title" className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl">
              <HeartHandshake aria-hidden className="size-6 text-coral-dark" />
              {LIMITED_ACCESS_TIPS.title}
            </h2>
            <StatusBadge status={LIMITED_ACCESS_TIPS.status} />
          </div>
          <p className="mt-2 text-ink-soft">{LIMITED_ACCESS_TIPS.intro}</p>
          <ul className="mt-4 space-y-2.5">
            {LIMITED_ACCESS_TIPS.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed sm:text-[0.95rem]">
                <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-coral-dark" />
                {item}
              </li>
            ))}
          </ul>
          <SourceList refIds={LIMITED_ACCESS_TIPS.refs} className="mt-4" />
        </Card>
      </Section>

      <NextStep
        to="/cerita"
        title="Baca cerita keseharian yang relatable"
        text="Lihat bagaimana tokoh fiktif menghadapi situasi sibuk dan rasa malu."
        label="Buka Ruang Cerita"
      />
    </>
  );
}
