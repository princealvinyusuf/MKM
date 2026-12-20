import { useState } from 'react';
import { Link } from 'react-router';
import { Check, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { PageHeader, ProgressBar, NextStep } from '../components/ui/Page';
import { Card, Section, Callout } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Celebration } from '../components/ui/Celebration';
import { Mascot } from '../components/illustrations/Mascot';
import { CHALLENGES } from '../content/challenges';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../lib/storage';

export default function Tantangan() {
  const [doneIds, setDoneIds, resetDone] = useLocalStorage<string[]>(STORAGE_KEYS.challenges, []);
  const [burstKey, setBurstKey] = useState(0);
  const [lastCompleted, setLastCompleted] = useState<string | null>(null);

  const validDone = CHALLENGES.filter((c) => doneIds.includes(c.id));
  const progress = validDone.length / CHALLENGES.length;

  const toggle = (id: string, title: string) => {
    const exists = doneIds.includes(id);
    if (exists) {
      setDoneIds((prev) => prev.filter((x) => x !== id));
    } else {
      setDoneIds((prev) => [...prev, id]);
      setBurstKey((k) => k + 1);
      setLastCompleted(title);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Mini-Challenge"
        title="Tantangan Peduli Diri"
        description="Langkah kecil yang bisa kamu coba sesuai ritmemu sendiri. Tidak ada streak, tidak ada hukuman — setiap usaha kecil patut diapresiasi."
        illustration={<Mascot mood={validDone.length > 0 ? 'cheer' : 'happy'} />}
        tone="mint"
      />

      <Section labelledBy="progress-title">
        <Card tone="lavender" className="relative mb-8 !p-6">
          <Celebration burstKey={burstKey} />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 id="progress-title" className="text-xl font-extrabold">
                {validDone.length === 0
                  ? 'Yuk mulai dari satu tantangan!'
                  : validDone.length === CHALLENGES.length
                    ? 'Semua tantangan sudah kamu coba — keren banget! 💜'
                    : `${validDone.length} dari ${CHALLENGES.length} tantangan sudah kamu tandai`}
              </h2>
              <p className="mt-1 text-sm text-ink-soft" role="status" aria-live="polite">
                {lastCompleted
                  ? `Apresiasi untukmu! Kamu baru saja menandai "${lastCompleted}".`
                  : 'Tandai aktivitas yang sudah kamu pelajari atau coba.'}
              </p>
            </div>
            {validDone.length > 0 && (
              <Button size="sm" variant="ghost" onClick={() => { resetDone(); setLastCompleted(null); }} icon={<RotateCcw aria-hidden className="size-4" />}>
                Reset tanda
              </Button>
            )}
          </div>
          <ProgressBar value={progress} label="Progres tantangan peduli diri" className="mt-4" />
        </Card>

        <ul className="grid gap-4 md:grid-cols-2">
          {CHALLENGES.map((c) => {
            const done = doneIds.includes(c.id);
            return (
              <li key={c.id}>
                <Card tone={done ? 'mint' : 'white'} className="flex h-full flex-col transition">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid size-12 place-items-center rounded-2xl bg-white text-2xl shadow-soft" aria-hidden>
                        {c.emoji}
                      </span>
                      <div>
                        <Badge tone={done ? 'mint' : 'lavender'}>{c.kap}</Badge>
                        <h3 className="mt-1 text-lg font-extrabold">{c.title}</h3>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-ink-soft">{c.description}</p>
                  <ol className="mt-3 space-y-1.5 text-sm text-ink-soft">
                    {c.steps.map((s, idx) => (
                      <li key={s} className="flex gap-2">
                        <span className="font-bold text-grape">{idx + 1}.</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <Button
                      size="sm"
                      variant={done ? 'secondary' : 'primary'}
                      aria-pressed={done}
                      onClick={() => toggle(c.id, c.title)}
                      icon={done ? <Check aria-hidden className="size-4" /> : <Sparkles aria-hidden className="size-4" />}
                    >
                      {done ? 'Sudah Dicoba' : 'Tandai Sudah Dicoba'}
                    </Button>
                    {c.link && (
                      <Link to={c.link.to} className="inline-flex items-center gap-1 text-sm font-bold text-grape hover:underline">
                        {c.link.label}
                        <ArrowRight aria-hidden className="size-4" />
                      </Link>
                    )}
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>

        <Callout type="info" className="mt-6" title="Catatan tentang tantangan ini">
          Fitur ini adalah dukungan motivasional untuk membantu membangun kebiasaan positif, <strong>bukan</strong> alat ukur kepatuhan
          atau penilaian medis. Tanda tantangan hanya disimpan secara lokal di perangkatmu.
        </Callout>
      </Section>

      <NextStep
        to="/evaluasi"
        title="Bagaimana pengalamanmu di website ini?"
        text="Bantu kami meningkatkan kampanye dengan evaluasi ringan yang sukarela dan anonim."
        label="Isi Evaluasi Singkat"
      />
    </>
  );
}
