import { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Square,
  Bell,
  BellOff,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { Link } from 'react-router';
import { PageHeader, ProgressRing, NextStep } from '../components/ui/Page';
import { Card, Section, Callout } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Mascot } from '../components/illustrations/Mascot';
import { useReminder, DUE_MESSAGES } from '../context/ReminderContext';
import {
  INTERVAL_OPTIONS,
  formatDuration,
  formatDurationSpoken,
  formatClock,
} from '../lib/timer';
import { clearAllData } from '../lib/storage';

export default function Pengingat() {
  const {
    state,
    remainingMs,
    progress,
    due,
    storageOk,
    start,
    changed,
    pause,
    resume,
    stop,
    changeInterval,
    notifEnabled,
    notifSupport,
    enableNotifications,
    disableNotifications,
  } = useReminder();

  const [clearedMsg, setClearedMsg] = useState(false);

  const handleClear = () => {
    clearAllData();
    stop();
    setClearedMsg(true);
    window.setTimeout(() => setClearedMsg(false), 4000);
  };

  const statusText =
    state.status === 'idle'
      ? 'Belum dimulai'
      : due
        ? 'Waktunya ganti pembalut!'
        : state.status === 'paused'
          ? 'Dijeda'
          : 'Sedang berjalan';

  const nextTimeText =
    state.status === 'running' && state.dueAt !== null
      ? due
        ? 'Sekarang — yuk ganti pembalut'
        : `Sekitar pukul ${formatClock(state.dueAt)}`
      : state.status === 'paused'
        ? `Dijeda (tersisa ${formatDurationSpoken(remainingMs)})`
        : 'Tekan "Mulai Pengingat" saat memakai pembalut baru';

  const dueMessage = DUE_MESSAGES[(state.dueAt ?? 0) % DUE_MESSAGES.length];

  return (
    <>
      <PageHeader
        eyebrow="Pengingat Sukarela"
        title="Pengingat Ganti Pembalut"
        description="Biar kamu tidak perlu terus mengingat-ingat waktu. Mulai manual saat memakai pembalut baru — tanpa mengisi tanggal menstruasi atau data pribadi."
        illustration={<Mascot mood={due ? 'cheer' : state.status === 'running' ? 'happy' : 'calm'} />}
        tone="mint"
      />

      <Section labelledBy="timer-panel-title">
        <h2 id="timer-panel-title" className="sr-only">
          Panel pengingat
        </h2>

        {!storageOk && (
          <Callout type="important" title="Penyimpanan lokal tidak tersedia" className="mb-5">
            Browser sedang dalam mode yang memblokir penyimpanan lokal. Pengingat tetap berjalan selama halaman ini terbuka, tetapi akan
            kembali ke awal jika halaman dimuat ulang.
          </Callout>
        )}

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {/* PANEL TIMER UTAMA */}
          <Card tone="white" className="flex flex-col items-center text-center !p-6 sm:!p-8">
            <Badge tone={due ? 'blush' : state.status === 'running' ? 'mint' : state.status === 'paused' ? 'sun' : 'lavender'}>
              {statusText}
            </Badge>

            <div className="my-6">
              <ProgressRing
                value={progress}
                size={250}
                stroke={16}
                barClass={due ? 'text-coral-dark' : state.status === 'paused' ? 'text-lavender' : 'text-grape'}
              >
                <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {state.status === 'idle' ? 'Interval' : due ? 'Saatnya ganti' : 'Sisa waktu'}
                </p>
                <p
                  className="mt-1 text-4xl font-extrabold tabular-nums tracking-tight text-ink sm:text-5xl"
                  aria-live="off"
                >
                  {formatDuration(remainingMs)}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-soft">
                  {state.status === 'idle' ? 'Siap dimulai' : formatDurationSpoken(remainingMs)}
                </p>
              </ProgressRing>
            </div>

            {/* STATUS BERIKUTNYA */}
            <div className="w-full rounded-2xl bg-lavender-50 px-4 py-3 text-sm" role="status" aria-live="polite">
              <span className="block text-xs font-bold uppercase tracking-wider text-grape">Status berikutnya</span>
              <span className="mt-0.5 block font-semibold text-ink">{nextTimeText}</span>
            </div>

            {/* PESAN POSITIF SAAT WAKTU TIBA */}
            {due && (
              <div className="mt-4 w-full rounded-2xl bg-mint-50 p-4 text-left ring-1 ring-mint" role="alert">
                <p className="flex items-center gap-2 font-extrabold text-mint-dark">
                  <CheckCircle2 aria-hidden className="size-5" />
                  Waktunya peduli diri!
                </p>
                <p className="mt-1 text-sm text-ink">{dueMessage}</p>
              </div>
            )}

            {/* TOMBOL KONTROL */}
            <div className="mt-6 flex w-full flex-wrap justify-center gap-3">
              {state.status === 'idle' && (
                <Button size="lg" onClick={() => start()} icon={<Play aria-hidden className="size-5" />}>
                  Mulai Pengingat
                </Button>
              )}

              {state.status === 'running' && (
                <>
                  <Button size="lg" onClick={changed} icon={<RotateCcw aria-hidden className="size-5" />}>
                    Sudah Ganti
                  </Button>
                  <Button variant="secondary" onClick={pause} icon={<Pause aria-hidden className="size-5" />}>
                    Jeda
                  </Button>
                  <Button variant="danger" onClick={stop} icon={<Square aria-hidden className="size-4" />}>
                    Hentikan Pengingat
                  </Button>
                </>
              )}

              {state.status === 'paused' && (
                <>
                  <Button size="lg" onClick={resume} icon={<Play aria-hidden className="size-5" />}>
                    Lanjutkan
                  </Button>
                  <Button variant="secondary" onClick={changed} icon={<RotateCcw aria-hidden className="size-5" />}>
                    Sudah Ganti
                  </Button>
                  <Button variant="danger" onClick={stop} icon={<Square aria-hidden className="size-4" />}>
                    Hentikan Pengingat
                  </Button>
                </>
              )}
            </div>
          </Card>

          {/* PENGATURAN & TRANSPARANSI */}
          <div className="flex flex-col gap-5">
            {/* PILIH INTERVAL */}
            <Card tone="white">
              <h3 className="text-lg font-extrabold">Pilih interval pengingat</h3>
              <p className="mt-1 text-sm text-ink-soft">
                Default 4 jam sesuai acuan kampanye. Pilih lebih singkat saat aliran sedang deras.
                {state.status !== 'idle' && ' Hentikan pengingat terlebih dahulu untuk mengganti interval.'}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {INTERVAL_OPTIONS.map((opt) => {
                  const selected = state.intervalMs === opt.ms;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={state.status !== 'idle'}
                      aria-pressed={selected}
                      onClick={() => changeInterval(opt.ms)}
                      className={`rounded-2xl p-3 text-left ring-2 transition disabled:cursor-not-allowed disabled:opacity-60 ${
                        selected ? 'bg-lavender-50 ring-grape' : 'bg-white ring-ink/10 hover:ring-lavender'
                      }`}
                    >
                      <span className="flex items-center justify-between font-bold">
                        {opt.label}
                        {opt.demo && <Badge tone="sun" className="!px-2 !py-0.5 !text-[0.65rem]">Demo</Badge>}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-soft">{opt.hint}</span>
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* NOTIFIKASI BROWSER (OPT-IN & JUJUR) */}
            <Card tone="lavender">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold">Notifikasi browser (opsional)</h3>
                  <p className="mt-1 text-sm text-ink-soft">
                    Izinkan notifikasi agar muncul pemberitahuan saat waktu penggantian tiba.
                  </p>
                </div>
                {notifEnabled ? (
                  <Bell aria-hidden className="size-6 shrink-0 text-grape" />
                ) : (
                  <BellOff aria-hidden className="size-6 shrink-0 text-ink-soft" />
                )}
              </div>

              <div className="mt-4">
                {notifSupport === 'unsupported' ? (
                  <p className="text-sm font-medium text-ink-soft">
                    Browser ini tidak mendukung notifikasi web. Kamu tetap bisa melihat hitungan mundur langsung di halaman ini.
                  </p>
                ) : notifSupport === 'denied' ? (
                  <p className="text-sm font-medium text-coral-dark">
                    Izin notifikasi sedang diblokir di pengaturan browser. Jika ingin mengaktifkan, ubah izin situs di browser lalu muat ulang.
                  </p>
                ) : notifEnabled ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone="mint">Notifikasi aktif</Badge>
                    <Button size="sm" variant="secondary" onClick={disableNotifications}>
                      Nonaktifkan
                    </Button>
                  </div>
                ) : (
                  <Button size="sm" onClick={() => void enableNotifications()} icon={<Bell aria-hidden className="size-4" />}>
                    Aktifkan Notifikasi Browser
                  </Button>
                )}
              </div>

              <Callout type="info" className="mt-4">
                <strong>Catatan jujur:</strong> Notifikasi browser hanya dapat muncul saat halaman/tab website ini masih terbuka di
                browser. Jika tab atau browser ditutup, notifikasi <strong>tidak akan berjalan di latar belakang</strong> (website ini
                tidak memakai server push). Status hitungan tetap tersimpan secara lokal dan akurat saat kamu membuka halaman ini kembali.
              </Callout>
            </Card>

            {/* PRIVASI & HAPUS DATA LOKAL */}
            <Card tone="white">
              <div className="flex items-start gap-3">
                <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-mint-dark" />
                <div className="flex-1 text-sm text-ink-soft">
                  <p className="font-bold text-ink">Privasi terjaga</p>
                  <p className="mt-1">
                    Hanya status timer saat ini yang disimpan secara lokal di perangkatmu (tidak ada riwayat menstruasi, nama, atau email).{' '}
                    <Link to="/privasi" className="font-semibold text-grape underline underline-offset-2">
                      Pelajari cara kerja data lokal
                    </Link>
                    .
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <Button size="sm" variant="danger" onClick={handleClear} icon={<Trash2 aria-hidden className="size-4" />}>
                      Hapus Semua Data Lokal
                    </Button>
                    {clearedMsg && (
                      <span role="status" className="text-xs font-bold text-mint-dark">
                        Semua data lokal telah dihapus.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Callout type="tip" className="mt-6" title="Ingat: 4 jam itu acuan, bukan batas">
          <span className="inline-flex items-center gap-1">
            <Info aria-hidden className="size-4 shrink-0" />
            Jika pembalut terasa basah, penuh, atau tidak nyaman sebelum waktu habis, ganti saja lebih awal lalu tekan{' '}
            <strong>Sudah Ganti</strong>.
          </span>
        </Callout>
      </Section>

      <NextStep
        to="/tantangan"
        title="Sudah coba pengingatnya?"
        text="Tandai di Tantangan Peduli Diri dan lihat ide kebiasaan ringan lainnya."
        label="Buka Tantangan Peduli Diri"
      />
    </>
  );
}
