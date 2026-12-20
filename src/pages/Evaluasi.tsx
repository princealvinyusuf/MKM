import { useState } from 'react';
import { CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { PageHeader, ProgressBar, NextStep } from '../components/ui/Page';
import { Card, Section, Callout } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Mascot } from '../components/illustrations/Mascot';
import { EVAL_ITEMS, EVAL_DIMENSIONS, LIKERT_LABELS, type EvalDimension } from '../content/evaluation';

export default function Evaluasi() {
  // Jawaban hanya disimpan di state memori — tidak dikirim ke server dan tidak disimpan di localStorage.
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === EVAL_ITEMS.length;

  const setAnswer = (id: string, val: number) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const dimensionAverages = (Object.keys(EVAL_DIMENSIONS) as EvalDimension[]).map((dim) => {
    const items = EVAL_ITEMS.filter((i) => i.dimension === dim);
    const sum = items.reduce((acc, i) => acc + (answers[i.id] ?? 0), 0);
    return {
      dim,
      ...EVAL_DIMENSIONS[dim],
      avg: items.length ? sum / items.length : 0,
    };
  });

  return (
    <>
      <PageHeader
        eyebrow="Evaluasi Awal (Sukarela)"
        title="Evaluasi Kampanye"
        description="Ceritakan bagaimana pendapatmu setelah menjelajahi website ini. Jawaban hanya diproses di perangkatmu untuk menampilkan ringkasan — tidak dikirim ke server mana pun."
        illustration={<Mascot mood={submitted ? 'cheer' : 'happy'} />}
        tone="lavender"
      />

      <Section labelledBy="eval-form-title">
        <h2 id="eval-form-title" className="sr-only">
          Formulir evaluasi skala Likert 1 sampai 5
        </h2>

        <Callout type="info" title="Privasi & batasan evaluasi" className="mb-6">
          <span className="inline-flex items-center gap-1.5 font-semibold text-mint-dark">
            <ShieldCheck aria-hidden className="size-4" /> Diproses 100% secara lokal.
          </span>{' '}
          Versi awal ini tidak menyimpan jawaban individu ke server dan tidak meminta identitas pribadi. Evaluasi langsung ini hanya
          memberikan gambaran awal atas pemahaman, sikap, dan motivasi saat ini — <strong>bukan</strong> bukti perubahan perilaku jangka
          panjang. Apabila kelak dikembangkan untuk penelitian resmi dengan pengumpulan data, diperlukan mekanisme terpisah dengan
          persetujuan (informed consent), pemberitahuan privasi, serta perlindungan anak.
        </Callout>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-5">
            <Card tone="white" className="!p-5">
              <div className="flex items-center justify-between text-sm font-semibold text-ink-soft">
                <span>
                  Terisi {answeredCount} dari {EVAL_ITEMS.length} pernyataan
                </span>
                <span>Skala 1 (Sangat tidak setuju) – 5 (Sangat setuju)</span>
              </div>
              <ProgressBar value={answeredCount / EVAL_ITEMS.length} label="Progres pengisian evaluasi" className="mt-3" />
            </Card>

            {EVAL_ITEMS.map((item, idx) => {
              const dim = EVAL_DIMENSIONS[item.dimension];
              const current = answers[item.id];
              return (
                <Card key={item.id} tone="white" as="section">
                  <fieldset>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="lavender">{dim.label}</Badge>
                      <span className="text-xs font-semibold text-ink-soft">
                        {idx + 1} / {EVAL_ITEMS.length}
                      </span>
                    </div>
                    <legend className="text-base font-bold text-ink sm:text-lg">{item.statement}</legend>

                    <div className="mt-4 grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map((val) => {
                        const checked = current === val;
                        return (
                          <label
                            key={val}
                            className={`flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-2xl p-2 text-center ring-2 transition ${
                              checked
                                ? 'bg-grape text-white ring-grape shadow-soft'
                                : 'bg-lavender-50/60 text-ink ring-transparent hover:ring-lavender'
                            }`}
                          >
                            <input
                              type="radio"
                              name={item.id}
                              value={val}
                              checked={checked}
                              onChange={() => setAnswer(item.id, val)}
                              className="sr-only"
                            />
                            <span className="text-lg font-extrabold">{val}</span>
                            <span className={`hidden text-[0.65rem] leading-tight sm:block ${checked ? 'text-lavender-50' : 'text-ink-soft'}`}>
                              {LIKERT_LABELS[val - 1]}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    <div className="mt-1.5 flex justify-between text-[0.7rem] text-ink-soft sm:hidden">
                      <span>1: Sangat tidak setuju</span>
                      <span>5: Sangat setuju</span>
                    </div>
                  </fieldset>
                </Card>
              );
            })}

            <div className="flex flex-col items-center gap-3 pt-2">
              <Button type="submit" size="lg" disabled={!allAnswered} icon={<CheckCircle2 aria-hidden className="size-5" />}>
                Lihat Ringkasan Evaluasi
              </Button>
              {!allAnswered && (
                <p className="text-sm text-ink-soft">
                  Pilih jawaban untuk semua {EVAL_ITEMS.length} pernyataan agar bisa melihat ringkasan.
                </p>
              )}
            </div>
          </form>
        ) : (
          <Card tone="mint" className="mx-auto max-w-2xl !p-6 sm:!p-8">
            <div className="text-center">
              <Mascot mood="cheer" className="mx-auto w-28" />
              <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">Terima kasih sudah berbagi pendapat! 💜</h3>
              <p className="mt-2 text-ink-soft">
                Berikut ringkasan refleksimu (hanya tampil di layarmu dan akan hilang saat halaman ditutup atau di-reset):
              </p>
            </div>

            <ul className="mt-6 space-y-3">
              {dimensionAverages.map((d) => (
                <li key={d.dim} className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-mint">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-ink">{d.label}</p>
                      <p className="text-xs text-ink-soft">{d.kap}</p>
                    </div>
                    <span className="text-lg font-extrabold text-grape tabular-nums">{d.avg.toFixed(1)} / 5</span>
                  </div>
                  <ProgressBar value={d.avg / 5} label={`Skor ${d.label}`} className="mt-2" />
                </li>
              ))}
            </ul>

            <Callout type="care" className="mt-6" title="Pesan kecil untuk dibawa pulang">
              Kebiasaan baik dimulai dari langkah kecil yang nyaman. Ingat: jangan tunggu pembalut terasa penuh — sekitar setiap 4 jam
              (atau lebih cepat saat basah/tidak nyaman) adalah bentuk kepedulianmu pada diri sendiri.
            </Callout>

            <div className="mt-6 flex justify-center">
              <Button variant="secondary" onClick={reset} icon={<RotateCcw aria-hidden className="size-4" />}>
                Isi Ulang Evaluasi
              </Button>
            </div>
          </Card>
        )}
      </Section>

      <NextStep
        to="/tentang"
        title="Ingin tahu sumber & kerangka ilmiahnya?"
        text="Lihat latar belakang kampanye, model KAP, Fogg Behavior Model, dan seluruh rujukan."
        label="Tentang Kampanye & Sumber"
      />
    </>
  );
}
