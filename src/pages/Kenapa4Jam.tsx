import { useState } from 'react';
import { Clock4, AlertCircle, CheckCircle2, Droplets, BellRing } from 'lucide-react';
import { PageHeader, SourceList, NextStep } from '../components/ui/Page';
import { Card, Section, SectionHeading, Callout } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/Badge';
import { LinkButton } from '../components/ui/Button';
import { Mascot } from '../components/illustrations/Mascot';
import { TIMELINE, FLOW_LEVELS, CHANGE_EARLIER, WHY_NOT_WAIT, WHY_STATUS, WHY_REFS } from '../content/whyFourHours';

export default function Kenapa4Jam() {
  const [selectedHour, setSelectedHour] = useState(0);
  const [flowId, setFlowId] = useState<'ringan' | 'sedang' | 'deras'>('sedang');

  const currentStop = TIMELINE[selectedHour] ?? TIMELINE[0];
  const currentFlow = FLOW_LEVELS.find((f) => f.id === flowId) ?? FLOW_LEVELS[1];

  return (
    <>
      <PageHeader
        eyebrow="Pesan Utama Kampanye"
        title="Kenapa sekitar 4 jam?"
        description="Empat jam adalah acuan kampanye untuk membantu membangun rutinitas mengganti pembalut — bukan aturan medis yang berlaku mutlak untuk semua orang."
        illustration={<Mascot mood="wave" />}
        tone="blush"
      >
        <LinkButton to="/pengingat" icon={<BellRing aria-hidden className="size-5" />}>
          Coba Pengingat 4 Jam
        </LinkButton>
      </PageHeader>

      <Section labelledBy="disclaimer-title">
        <Callout type="important" title="Penting untuk diketahui">
          <span id="disclaimer-title" className="sr-only">Catatan penting tentang acuan 4 jam</span>
          <strong>4 jam adalah acuan kampanye untuk pembalut</strong>, bukan aturan medis mutlak dan tidak berlaku sama untuk semua jenis
          produk menstruasi (seperti tampon atau menstrual cup). Pembalut dapat perlu diganti <strong>lebih cepat</strong> jika terasa basah,
          penuh, atau tidak nyaman.
        </Callout>
      </Section>

      {/* TIMELINE INTERAKTIF 0–4 JAM */}
      <Section className="!pt-0" labelledBy="timeline-title">
        <SectionHeading
          id="timeline-title"
          eyebrow="Timeline edukatif"
          title="Perjalanan 0 sampai 4 jam"
          description="Geser atau pilih jam di bawah ini untuk melihat ide rutinitas. Timeline ini bersifat edukatif untuk membantu kebiasaan, bukan gambaran perubahan biologis yang pasti di tiap jam."
          extra={<StatusBadge status={WHY_STATUS} />}
        />

        <Card tone="white" className="!p-6 sm:!p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {TIMELINE.map((stop) => {
              const active = stop.hour === selectedHour;
              return (
                <button
                  key={stop.hour}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedHour(stop.hour)}
                  className={`flex min-h-12 flex-1 min-w-[4.5rem] flex-col items-center justify-center rounded-2xl px-3 py-2 text-sm font-bold transition ${
                    active
                      ? 'bg-grape text-white shadow-soft'
                      : 'bg-lavender-50 text-ink-soft hover:bg-lavender-100 hover:text-ink'
                  }`}
                >
                  <Clock4 aria-hidden className="mb-0.5 size-4" />
                  Jam ke-{stop.hour}
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <label htmlFor="timeline-range" className="sr-only">
              Pilih jam pada timeline 0 sampai 4 jam
            </label>
            <input
              id="timeline-range"
              type="range"
              min={0}
              max={4}
              step={1}
              value={selectedHour}
              onChange={(e) => setSelectedHour(Number(e.target.value))}
              className="t4j-range h-2 w-full cursor-pointer rounded-full bg-lavender-100"
            />
          </div>

          <div className="mt-6 grid items-center gap-6 rounded-2xl bg-lavender-50 p-5 sm:p-6 md:grid-cols-[auto_1fr]" aria-live="polite">
            <div className="grid size-20 place-items-center rounded-3xl bg-white text-3xl font-extrabold text-grape shadow-soft">
              {currentStop.hour}j
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-grape">Jam ke-{currentStop.hour}</p>
              <h3 className="mt-0.5 text-xl font-extrabold">{currentStop.title}</h3>
              <p className="mt-2 text-ink-soft">{currentStop.text}</p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-grape ring-1 ring-lavender-100">
                <CheckCircle2 aria-hidden className="size-4" />
                {currentStop.action}
              </p>
            </div>
          </div>
        </Card>
      </Section>

      {/* KENAPA TIDAK MENUNGGU PENUH */}
      <Section className="!pt-0" labelledBy="not-wait-title">
        <SectionHeading
          id="not-wait-title"
          eyebrow="Ubah kebiasaan"
          title="Kenapa sebaiknya tidak menunggu sampai penuh?"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {WHY_NOT_WAIT.map((item, idx) => (
            <Card key={item.title} tone={idx === 1 ? 'blush' : idx === 2 ? 'mint' : 'lavender'}>
              <h3 className="text-lg font-extrabold">{item.title}</h3>
              <p className="mt-2 text-ink-soft">{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ALIRAN MENSTRUASI */}
      <Section className="!pt-0" labelledBy="flow-title">
        <SectionHeading
          id="flow-title"
          eyebrow="Sesuaikan kebutuhanmu"
          title="Beda aliran, beda ritme"
          description="Pilih kondisi aliran untuk melihat panduan singkat."
        />
        <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-2" role="tablist" aria-label="Tingkat aliran menstruasi">
            {FLOW_LEVELS.map((f) => {
              const active = f.id === flowId;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFlowId(f.id)}
                  className={`flex min-h-14 items-center gap-3 rounded-2xl p-4 text-left font-bold ring-2 transition ${
                    active ? 'bg-grape text-white ring-grape shadow-soft' : 'bg-white text-ink ring-ink/10 hover:ring-lavender'
                  }`}
                >
                  <Droplets aria-hidden className="size-5 shrink-0" />
                  <span>
                    <span className="block">{f.label}</span>
                    <span className={`block text-xs font-normal ${active ? 'text-lavender-50' : 'text-ink-soft'}`}>
                      {f.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <Card tone="mint" className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-wider text-mint-dark">Panduan · {currentFlow.label}</p>
            <h3 className="mt-1 text-xl font-extrabold">{currentFlow.description}</h3>
            <p className="mt-3 text-ink-soft leading-relaxed">{currentFlow.guide}</p>
          </Card>
        </div>
      </Section>

      {/* KAPAN GANTI LEBIH AWAL */}
      <Section className="!pt-0" labelledBy="earlier-title">
        <SectionHeading
          id="earlier-title"
          eyebrow="Dengarkan tubuhmu"
          title="Situasi yang perlu ganti lebih awal"
          description="Jangan tunggu alarm berbunyi kalau kamu mengalami salah satu dari ini:"
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHANGE_EARLIER.map((item) => (
            <li key={item}>
              <Card tone="white" className="flex h-full items-start gap-3 !p-4">
                <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-grape" />
                <span className="font-medium">{item}</span>
              </Card>
            </li>
          ))}
        </ul>
        <SourceList refIds={WHY_REFS} className="mt-5" />
      </Section>

      <NextStep
        to="/mitos-fakta"
        title="Sudah paham? Uji lewat kuis seru!"
        text="Cek apakah pernyataan seputar ganti pembalut itu mitos atau fakta."
        label="Main Kuis Mitos atau Fakta"
      />
    </>
  );
}
