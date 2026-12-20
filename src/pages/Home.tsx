import { Link } from 'react-router';
import { ArrowRight, BellRing, BookHeart, Heart, Sparkles, HelpCircle, Trophy, Lock, Users } from 'lucide-react';
import { campaign } from '../config/campaign';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HeroIllustration } from '../components/illustrations/Scenes';
import { Mascot } from '../components/illustrations/Mascot';
import { LinkButton } from '../components/ui/Button';
import { Card, Section, SectionHeading } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import { ProgressBar, SourceList } from '../components/ui/Page';
import { StageSelector } from '../components/ui/StageSelector';
import { SURVEY, formatPercent } from '../content/survey';
import { EDU_TOPICS } from '../content/education';
import { MYTHS } from '../content/myths';
import { CHALLENGES } from '../content/challenges';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../lib/storage';
import { useReminder } from '../context/ReminderContext';
import { formatDuration } from '../lib/timer';

const JOURNEY = [
  {
    step: 'Kenali',
    kap: 'Knowledge',
    title: 'Pahami kenapa perlu ganti rutin',
    text: 'Info singkat & visual tentang MKM dan acuan sekitar 4 jam.',
    to: '/kenali',
    Icon: BookHeart,
    tone: 'bg-lavender-100 text-grape-dark',
  },
  {
    step: 'Rasakan',
    kap: 'Attitude',
    title: 'Nyaman itu bentuk peduli diri',
    text: 'Cerita & pesan positif yang dekat dengan keseharianmu.',
    to: '/cerita',
    Icon: Heart,
    tone: 'bg-blush text-coral-dark',
  },
  {
    step: 'Coba',
    kap: 'Practice',
    title: 'Mulai dari satu langkah kecil',
    text: 'Pakai pengingat, siapkan kit, dan ikuti tantangan.',
    to: '/pengingat',
    Icon: Sparkles,
    tone: 'bg-mint text-mint-dark',
  },
];

export default function Home() {
  useDocumentTitle();
  const [done] = useLocalStorage<string[]>(STORAGE_KEYS.challenges, []);
  const doneCount = CHALLENGES.filter((c) => done.includes(c.id)).length;
  const { state, remainingMs, due } = useReminder();
  const sampleMyth = MYTHS[0];

  return (
    <>
      {/* HERO — inti pesan terbaca dalam 5 detik pertama */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-gradient-to-b from-lavender-100 via-blush-50 to-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-8 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pb-16 md:pt-14">
          <div className="motion-safe:animate-fade-up">
            <Badge tone="white" className="mb-4">
              <span aria-hidden>📍</span> Kampanye Kebersihan Menstruasi · {campaign.city}
            </Badge>
            <h1 id="hero-title" className="text-[2.1rem] font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
              {campaign.tagline.split(',')[0]},{' '}
              <span className="bg-gradient-to-r from-grape to-[#b0508a] bg-clip-text text-transparent">
                {campaign.tagline.split(',').slice(1).join(',').trim()}
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-ink-soft sm:text-lg">
              Mengganti pembalut secara rutin — sekitar setiap {campaign.referenceHours} jam, atau lebih cepat kalau sudah basah
              atau tidak nyaman — bikin kamu tetap bersih, nyaman, dan percaya diri menjalani hari.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <LinkButton to="/kenapa-4-jam" size="lg" iconRight={<ArrowRight aria-hidden className="size-5" />}>
                Kenali Kebiasaannya
              </LinkButton>
              <LinkButton to="/pengingat" size="lg" variant="secondary" icon={<BellRing aria-hidden className="size-5" />}>
                {state.status === 'idle' ? 'Mulai Pengingat' : due ? 'Waktunya ganti!' : `Pengingat: ${formatDuration(remainingMs)}`}
              </LinkButton>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-ink-soft">
              <Lock aria-hidden className="size-4 text-grape" /> Tanpa daftar, tanpa login, tanpa pelacak.
            </p>
          </div>
          <HeroIllustration className="mx-auto w-full max-w-sm md:max-w-md" />
        </div>
      </section>

      {/* MENGENALI MASALAH — survei awal */}
      <Section labelledBy="survei-title">
        <SectionHeading
          id="survei-title"
          eyebrow="Kamu tidak sendiri"
          title="Tahu itu penting, tapi menjalankannya tidak selalu mudah"
          description={
            <>
              Survei awal kampanye ini terhadap <strong className="text-ink">{SURVEY.sampleSize} perempuan usia 13–24 tahun di Kota Batam</strong>{' '}
              ({SURVEY.period}) menemukan:
            </>
          }
          extra={<StatusBadge status={SURVEY.status} />}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SURVEY.stats.map((s, i) => (
            <li key={s.id}>
              <Card tone={i % 2 ? 'blush' : 'lavender'} className="h-full motion-safe:animate-fade-up" >
                <p className="text-4xl font-extrabold text-grape tabular-nums">{formatPercent(s.value)}</p>
                <p className="mt-1 font-semibold">{s.label}</p>
                <ProgressBar value={s.value / 100} label={`${formatPercent(s.value)} ${s.label}`} className="mt-3" />
                <p className="mt-3 text-sm text-ink-soft">{s.plain}</p>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-start">
          <p className="flex-1 rounded-2xl bg-white p-4 text-sm text-ink-soft ring-1 ring-ink/5">
            <Users aria-hidden className="mr-1 inline size-4 text-grape" />
            <strong className="text-ink">Catatan:</strong> {SURVEY.caveat}
          </p>
          <SourceList refIds={[SURVEY.sourceRefId]} className="lg:w-96" />
        </div>
      </Section>

      {/* PILIH KATEGORI */}
      <Section className="!pt-0" labelledBy="stage-title">
        <Card tone="white" className="!p-5 sm:!p-7">
          <h2 id="stage-title" className="sr-only">
            Pilih kategori konten
          </h2>
          <StageSelector />
        </Card>
      </Section>

      {/* JOURNEY KAP */}
      <Section className="!pt-0" labelledBy="journey-title">
        <SectionHeading
          id="journey-title"
          eyebrow="3 langkah kecil"
          title="Kenali, rasakan, lalu coba"
          description="Bukan sekadar tahu — kampanye ini membantumu menjadikan ganti pembalut sebagai rutinitas yang ringan."
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {JOURNEY.map((j, i) => (
            <li key={j.step}>
              <Link
                to={j.to}
                className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-6 shadow-soft ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-center gap-3">
                  <span className={`grid size-12 place-items-center rounded-2xl ${j.tone}`}>
                    <j.Icon aria-hidden className="size-6" />
                  </span>
                  <span className="text-sm font-bold text-ink-soft">
                    Langkah {i + 1} · {j.step}
                    <span className="block text-xs font-semibold text-grape">{j.kap}</span>
                  </span>
                </div>
                <p className="mt-4 text-lg font-extrabold">{j.title}</p>
                <p className="mt-1 flex-1 text-ink-soft">{j.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-bold text-grape">
                  Buka <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      {/* PREVIEW EDUKASI */}
      <Section className="!pt-0" labelledBy="edu-title">
        <SectionHeading id="edu-title" eyebrow="Edukasi singkat" title="Yang perlu kamu tahu" />
        <div className="grid gap-4 md:grid-cols-3">
          {EDU_TOPICS.filter((t) => ['mkm', 'ganti-teratur', 'buang'].includes(t.id)).map((t) => (
            <Card key={t.id} as="article" className="flex flex-col">
              <h3 className="text-lg font-extrabold">{t.title}</h3>
              <p className="mt-2 flex-1 text-ink-soft">{t.summary}</p>
              <Link to="/kenali" className="mt-4 inline-flex items-center gap-1 font-bold text-grape hover:underline">
                Pelajari selengkapnya <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* PREVIEW KUIS & TANTANGAN */}
      <Section className="!pt-0" labelledBy="interaksi-title">
        <SectionHeading id="interaksi-title" eyebrow="Coba sendiri" title="Kuis & tantangan seru" />
        <div className="grid gap-4 md:grid-cols-2">
          <Card tone="lavender" className="flex flex-col">
            <div className="flex items-center gap-2 font-bold text-grape">
              <HelpCircle aria-hidden className="size-5" /> Mitos atau Fakta?
            </div>
            <p className="mt-3 text-xl font-extrabold">“{sampleMyth.statement}”</p>
            <p className="mt-2 flex-1 text-ink-soft">Menurutmu ini mitos atau fakta? Cari tahu jawabannya beserta penjelasannya.</p>
            <LinkButton to="/mitos-fakta" className="mt-4 self-start">
              Main kuis ({MYTHS.length} soal)
            </LinkButton>
          </Card>
          <Card tone="mint" className="flex flex-col">
            <div className="flex items-center gap-2 font-bold text-mint-dark">
              <Trophy aria-hidden className="size-5" /> Tantangan Peduli Diri
            </div>
            <p className="mt-3 text-xl font-extrabold">
              {doneCount === 0 ? 'Mulai dari satu tantangan kecil' : `${doneCount} dari ${CHALLENGES.length} tantangan sudah kamu coba!`}
            </p>
            <ProgressBar value={doneCount / CHALLENGES.length} label="Progres tantangan" className="mt-3" />
            <p className="mt-3 flex-1 text-ink-soft">Tanpa streak, tanpa hukuman — cukup tandai yang sudah kamu pelajari atau coba.</p>
            <LinkButton to="/tantangan" variant="secondary" className="mt-4 self-start">
              Lihat tantangan
            </LinkButton>
          </Card>
        </div>
      </Section>

      {/* CTA PENGINGAT */}
      <Section className="!pt-0" labelledBy="cta-title">
        <div className="relative grid items-center gap-6 overflow-hidden rounded-[var(--radius-panel)] bg-grape p-6 text-white shadow-lift sm:p-10 md:grid-cols-[auto_1fr_auto]">
          <Mascot mood="cheer" className="mx-auto w-28 md:w-36" />
          <div>
            <h2 id="cta-title" className="text-2xl font-extrabold text-white sm:text-3xl">
              Biar {campaign.mascotName} yang ingat, kamu fokus beraktivitas.
            </h2>
            <p className="mt-2 text-lavender-50">
              Pengingat sukarela {campaign.referenceHours} jam. Tidak perlu mengisi tanggal menstruasi, nama, atau email.
            </p>
          </div>
          <Link
            to="/pengingat"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-7 font-bold text-grape shadow-soft transition hover:bg-blush"
          >
            <BellRing aria-hidden className="size-5" /> Mulai Pengingat
          </Link>
        </div>
        <p className="mt-6 text-center text-ink-soft">
          Sudah menjelajah?{' '}
          <Link to="/evaluasi" className="font-bold text-grape underline underline-offset-2">
            Bantu kami dengan evaluasi singkat (sukarela)
          </Link>
        </p>
      </Section>
    </>
  );
}
