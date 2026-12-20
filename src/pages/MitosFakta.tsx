import { useState } from 'react';
import { CheckCircle2, Info, ArrowRight, RotateCcw } from 'lucide-react';
import { PageHeader, ProgressBar, SourceList, NextStep } from '../components/ui/Page';
import { Card, Section } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge, StatusBadge } from '../components/ui/Badge';
import { Celebration } from '../components/ui/Celebration';
import { Mascot } from '../components/illustrations/Mascot';
import { MYTHS } from '../content/myths';

export default function MitosFakta() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<'mitos' | 'fakta' | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [burst, setBurst] = useState(0);

  const item = MYTHS[index];
  const isCorrect = picked !== null && picked === item.answer;

  const choose = (ans: 'mitos' | 'fakta') => {
    if (picked !== null) return;
    setPicked(ans);
    if (ans === item.answer) {
      setScore((s) => s + 1);
      setBurst((b) => b + 1);
    }
  };

  const next = () => {
    if (index + 1 < MYTHS.length) {
      setIndex((i) => i + 1);
      setPicked(null);
    } else {
      setFinished(true);
      setBurst((b) => b + 1);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <>
      <PageHeader
        eyebrow="Kuis Interaktif"
        title="Mitos atau Fakta?"
        description="Yuk tebak 8 pernyataan seputar mengganti pembalut dan kebersihan menstruasi. Tidak ada nilai jelek — semua jawaban disertai penjelasan."
        illustration={<Mascot mood="think" />}
        tone="lavender"
      />

      <Section labelledBy="quiz-title">
        <h2 id="quiz-title" className="sr-only">
          Kuis Mitos atau Fakta
        </h2>

        {!finished ? (
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 flex items-center justify-between text-sm font-semibold text-ink-soft">
              <span>
                Pertanyaan {index + 1} dari {MYTHS.length}
              </span>
              <span>Jawaban tepat: {score}</span>
            </div>
            <ProgressBar value={(index + (picked ? 1 : 0)) / MYTHS.length} label="Progres kuis" className="mb-6" />

            <Card tone="white" className="relative !p-6 sm:!p-8">
              <Celebration burstKey={burst} />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="lavender">Pernyataan #{index + 1}</Badge>
                <StatusBadge status={item.status} />
              </div>

              <p className="mt-4 text-xl font-extrabold leading-snug sm:text-2xl">“{item.statement}”</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {(['mitos', 'fakta'] as const).map((opt) => {
                  const isPicked = picked === opt;
                  const isRightOpt = picked !== null && opt === item.answer;
                  const cls =
                    picked === null
                      ? 'bg-white text-ink ring-2 ring-ink/15 hover:ring-grape hover:bg-lavender-50'
                      : isRightOpt
                        ? 'bg-mint text-mint-dark ring-2 ring-mint-dark'
                        : isPicked
                          ? 'bg-blush text-coral-dark ring-2 ring-coral-dark'
                          : 'bg-white text-ink-soft ring-1 ring-ink/10 opacity-60';
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={picked !== null}
                      onClick={() => choose(opt)}
                      className={`min-h-14 rounded-2xl px-4 text-lg font-extrabold capitalize transition ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <div
                  className={`mt-6 rounded-2xl p-5 motion-safe:animate-fade-up ${
                    isCorrect ? 'bg-mint-50 ring-1 ring-mint' : 'bg-blush-50 ring-1 ring-blush'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <p className={`flex items-center gap-2 font-extrabold ${isCorrect ? 'text-mint-dark' : 'text-coral-dark'}`}>
                    {isCorrect ? (
                      <>
                        <CheckCircle2 aria-hidden className="size-5" />
                        Benar! Ini {item.answer.toUpperCase()}.
                      </>
                    ) : (
                      <>
                        <Info aria-hidden className="size-5" />
                        Kurang tepat — sebenarnya ini {item.answer.toUpperCase()}. Tidak apa-apa, yuk lihat penjelasannya!
                      </>
                    )}
                  </p>
                  <p className="mt-2 font-bold text-ink">{item.headline}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">{item.explanation}</p>
                  <SourceList refIds={item.refs} className="mt-4" />
                  <div className="mt-5 flex justify-end">
                    <Button onClick={next} icon={<ArrowRight aria-hidden className="size-5" />}>
                      {index + 1 < MYTHS.length ? 'Pertanyaan Selanjutnya' : 'Lihat Ringkasan'}
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>
        ) : (
          <Card tone="mint" className="relative mx-auto max-w-xl text-center !p-8">
            <Celebration burstKey={burst} count={24} />
            <Mascot mood="cheer" className="mx-auto w-28" />
            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">Keren, kamu sudah menyelesaikan kuis!</h3>
            <p className="mt-2 text-lg font-bold text-mint-dark">
              {score} dari {MYTHS.length} jawaban tepat
            </p>
            <p className="mt-2 text-ink-soft">
              {score >= 6
                ? 'Pemahamanmu tentang kebiasaan mengganti pembalut sudah sangat baik. Yuk terapkan dalam rutinitas harianmu!'
                : 'Belajar itu proses. Sekarang kamu sudah tahu fakta-fakta penting untuk tetap nyaman saat menstruasi.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button variant="secondary" onClick={restart} icon={<RotateCcw aria-hidden className="size-4" />}>
                Ulangi Kuis
              </Button>
            </div>
          </Card>
        )}
      </Section>

      <NextStep
        to="/tips"
        title="Bagaimana praktiknya saat sibuk?"
        text="Lihat tips mengganti pembalut saat di sekolah, kuliah, kantor, atau bepergian."
        label="Lihat Tips Beraktivitas"
      />
    </>
  );
}
