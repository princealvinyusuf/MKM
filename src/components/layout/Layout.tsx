import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router';
import { Header, MobileTabBar, MenuSheet } from './Header';
import { Footer } from './Footer';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Mascot } from '../illustrations/Mascot';
import { useReminder, DUE_MESSAGES } from '../../context/ReminderContext';
import { RefreshCcw } from 'lucide-react';

function DueModal() {
  const { dueModalOpen, dismissDue, changed, state } = useReminder();
  const msg = DUE_MESSAGES[(state.dueAt ?? 0) % DUE_MESSAGES.length];
  return (
    <Modal open={dueModalOpen} onClose={dismissDue} title="Waktunya ganti pembalut 💜" labelId="due-title">
      <div className="text-center">
        <Mascot mood="cheer" className="mx-auto w-28 motion-safe:animate-pop" />
        <p className="mt-2 text-ink-soft">{msg}</p>
        <p className="mt-1 text-sm text-ink-soft">Jangan lupa cuci tangan sebelum & sesudahnya.</p>
        <div className="mt-5 flex flex-col gap-2">
          <Button onClick={changed} icon={<RefreshCcw aria-hidden className="size-5" />}>
            Sudah Ganti — mulai lagi
          </Button>
          <Button variant="ghost" onClick={dismissDue}>
            Nanti sebentar
          </Button>
          <Link to="/tips" onClick={dismissDue} className="text-sm font-semibold text-grape underline underline-offset-2">
            Sedang di luar? Lihat tips beraktivitas
          </Link>
        </div>
      </div>
    </Modal>
  );
}

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // Gulir ke atas & pindahkan fokus ke konten utama saat ganti halaman (aksesibilitas).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#konten"
        className="sr-only z-50 rounded-full bg-grape px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Lewati ke konten utama
      </a>
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <main id="konten" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileTabBar onOpenMenu={() => setMenuOpen(true)} />
      <MenuSheet open={menuOpen} onClose={closeMenu} />
      <DueModal />
    </div>
  );
}
