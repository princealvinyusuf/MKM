import { useState } from 'react';
import { BookOpen, Film, Sparkles, CheckCircle2, Heart } from 'lucide-react';
import { PageHeader, NextStep } from '../components/ui/Page';
import { Card, Section, SectionHeading, Callout } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import { Mascot } from '../components/illustrations/Mascot';
import { STORIES, CAMPAIGN_VIDEO, type Story } from '../content/stories';
import { useLifeStage } from '../hooks/useLifeStage';

const toneMap: Record<Story['color'], 'blush' | 'mint' | 'lavender' | 'sun'> = {
  blush: 'blush',
  mint: 'mint',
  lavender: 'lavender',
  sun: 'sun',
};

function StoryCard({ story }: { story: Story }) {
  const [picked, setPicked] = useState<number | null>(null);
  const chosen = picked !== null ? story.choices[picked] : null;

  return (
    <Card tone="white" as="article" className="flex h-full flex-col !p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge tone={toneMap[story.color]}>
          <BookOpen aria-hidden className="size-3.5" />
          Cerita fiktif (ilustrasi)
        </Badge>
        <span className="text-xs font-semibold text-ink-soft">{story.setting}</span>
      </div>

      <h3 className="mt-3 text-xl font-extrabold">{story.title}</h3>
      <p className="text-sm font-semibold text-grape">{story.character}</p>

      <div className="mt-3 space-y-2 text-ink-soft">
        {story.scenes.map((scene) => (
          <p key={scene} className="leading-relaxed">
            {scene}
          </p>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-lavender-50 p-4">
        <p className="font-bold text-ink">{story.question}</p>
        <div className="mt-3 flex flex-col gap-2">
          {story.choices.map((c, idx) => {
            const active = picked === idx;
            return (
              <button
                key={c.label}
                type="button"
                aria-pressed={active}
                onClick={() => setPicked(idx)}
                className={`min-h-12 rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition ${
                  active
                    ? 'bg-grape text-white shadow-soft'
                    : 'bg-white text-ink ring-1 ring-ink/10 hover:ring-grape'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {chosen && (
          <div
            className={`mt-4 rounded-xl p-4 text-sm motion-safe:animate-fade-up ${
              chosen.tone === 'supportive' ? 'bg-mint-50 text-ink ring-1 ring-mint' : 'bg-blush-50 text-ink ring-1 ring-blush'
            }`}
            role="status"
            aria-live="polite"
          >
            <p className="flex items-center gap-1.5 font-bold">
              {chosen.tone === 'supportive' ? (
                <CheckCircle2 aria-hidden className="size-4 text-mint-dark" />
              ) : (
                <Heart aria-hidden className="size-4 text-coral-dark" />
              )}
              {chosen.tone === 'supportive' ? 'Langkah yang nyaman!' : 'Wajar banget merasa begitu'}
            </p>
            <p className="mt-1 leading-relaxed text-ink-soft">{chosen.outcome}</p>
            <p className="mt-2 inline-flex items-center gap-1 font-bold text-grape">
              <Sparkles aria-hidden className="size-4" />
              Pesan utama: {story.takeaway}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}

export default function Cerita() {
  const { stage, info } = useLifeStage();
  const [filterByStage, setFilterByStage] = useState(false);

  const visibleStories = filterByStage && stage ? STORIES.filter((s) => s.stages.includes(stage)) : STORIES;

  return (
    <>
      <PageHeader
        eyebrow="Ruang Cerita & Edukasi"
        title="Cerita yang dekat dengan keseharianmu"
        description="Pilih cerita di bawah dan tentukan langkah yang kamu pilih. Semua cerita adalah tokoh fiktif untuk ilustrasi, bukan testimoni nyata."
        illustration={<Mascot mood="happy" />}
        tone="blush"
      >
        {info && (
          <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-white px-4 font-semibold shadow-soft ring-1 ring-ink/5">
            <input
              type="checkbox"
              className="size-5 accent-[var(--color-grape)]"
              checked={filterByStage}
              onChange={(e) => setFilterByStage(e.target.checked)}
            />
            Tampilkan yang cocok untuk “{info.label}” saja
          </label>
        )}
      </PageHeader>

      <Section labelledBy="cerita-list-title">
        <SectionHeading
          id="cerita-list-title"
          eyebrow="Storytelling interaktif"
          title="5 situasi sehari-hari"
          extra={<StatusBadge status="prototype" />}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {visibleStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </Section>

      {/* RUANG VIDEO KAMPANYE */}
      <Section className="!pt-0" labelledBy="video-title">
        <SectionHeading
          id="video-title"
          eyebrow="Video kampanye"
          title={CAMPAIGN_VIDEO.title}
          description="Ruang untuk video kampanye pendek dilengkapi subtitle/transkrip bahasa Indonesia."
          extra={<StatusBadge status="prototype" />}
        />

        <Card tone="lavender" className="!p-6 sm:!p-8">
          {CAMPAIGN_VIDEO.src ? (
            <video controls poster={CAMPAIGN_VIDEO.poster ?? undefined} className="w-full rounded-2xl bg-ink">
              <source src={CAMPAIGN_VIDEO.src} type="video/mp4" />
              {CAMPAIGN_VIDEO.captionsSrc && (
                <track kind="captions" srcLang="id" label="Bahasa Indonesia" src={CAMPAIGN_VIDEO.captionsSrc} default />
              )}
            </video>
          ) : (
            <div className="grid place-items-center rounded-2xl bg-white/80 px-6 py-12 text-center ring-1 ring-lavender">
              <Film aria-hidden className="size-12 text-grape" />
              <p className="mt-3 text-lg font-extrabold">Slot Video Kampanye Pendek (Prototipe)</p>
              <p className="mt-1 max-w-md text-sm text-ink-soft">
                Video final bersama subtitle (.vtt) dapat dipasang dengan mengisi properti <code>src</code> dan <code>captionsSrc</code> di{' '}
                <code>src/content/stories.ts</code>.
              </p>
            </div>
          )}

          <details className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-ink/5">
            <summary className="cursor-pointer font-bold text-grape">Baca transkrip / naskah subtitle (prototipe)</summary>
            <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
              {CAMPAIGN_VIDEO.transcript.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>

          <Callout type="info" className="mt-4">
            Semua tokoh dan cerita di halaman ini adalah <strong>fiktif (ilustrasi edukatif)</strong>, bukan testimoni nyata dari
            responden penelitian.
          </Callout>
        </Card>
      </Section>

      <NextStep
        to="/pengingat"
        title="Siap mencoba rutinitas 4 jam?"
        text="Nyalakan pengingat sukarela agar kamu tidak lupa di tengah kesibukan."
        label="Coba Pengingat 4 Jam"
      />
    </>
  );
}
