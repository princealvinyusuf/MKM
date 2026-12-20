import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { Menu, X, BellRing } from 'lucide-react';
import { Logo } from './Logo';
import { ReminderPill } from './ReminderPill';
import { NAV_ITEMS, DESKTOP_NAV, MOBILE_TABS, navItem, type NavItem } from './nav';
import { useReminder } from '../../context/ReminderContext';
import { buttonClass } from '../ui/Button';

export function Header({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { state } = useReminder();
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Navigasi utama" className="ml-6 hidden lg:block">
          <ul className="flex items-center gap-1">
            {DESKTOP_NAV.map((to) => {
              const item = navItem(to);
              return (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `rounded-full px-3 py-2 text-sm font-semibold transition ${
                        isActive ? 'bg-lavender-100 text-grape-dark' : 'text-ink-soft hover:bg-lavender-50 hover:text-ink'
                      }`
                    }
                  >
                    {item.short}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ReminderPill />
          {state.status === 'idle' && (
            <NavLink to="/pengingat" className={buttonClass('primary', 'sm', 'hidden sm:inline-flex')}>
              <BellRing aria-hidden className="size-4" />
              Mulai Pengingat
            </NavLink>
          )}
          <button
            type="button"
            onClick={onOpenMenu}
            className="hidden min-h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold text-ink ring-1 ring-ink/10 hover:bg-lavender-50 md:inline-flex"
            aria-haspopup="dialog"
          >
            <Menu aria-hidden className="size-5" />
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}

/** Tab bar bawah untuk layar kecil (mobile-first). */
export function MobileTabBar({ onOpenMenu }: { onOpenMenu: () => void }) {
  return (
    <nav aria-label="Navigasi cepat" className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/5 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {MOBILE_TABS.map((to) => {
          const item = navItem(to);
          return (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex min-h-16 flex-col items-center justify-center gap-1 text-[0.7rem] font-semibold ${
                    isActive ? 'text-grape' : 'text-ink-soft'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`grid h-8 w-12 place-items-center rounded-full transition ${isActive ? 'bg-lavender-100' : ''}`}>
                      <item.Icon aria-hidden className="size-5" />
                    </span>
                    {item.short}
                  </>
                )}
              </NavLink>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={onOpenMenu}
            className="flex min-h-16 w-full flex-col items-center justify-center gap-1 text-[0.7rem] font-semibold text-ink-soft"
            aria-haspopup="dialog"
          >
            <span className="grid h-8 w-12 place-items-center rounded-full">
              <Menu aria-hidden className="size-5" />
            </span>
            Menu
          </button>
        </li>
      </ul>
    </nav>
  );
}

/** Menu lengkap (dialog) — dikelompokkan mengikuti alur pengguna. */
export function MenuSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const location = useLocation();
  const [lastPath, setLastPath] = useState(location.pathname);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    }
    if (!open && d.open) {
      if (typeof d.close === 'function') d.close();
      else d.removeAttribute('open');
    }
  }, [open]);

  // Tutup saat berpindah halaman (mis. tombol kembali browser).
  useEffect(() => {
    if (location.pathname !== lastPath) {
      setLastPath(location.pathname);
      if (open) onClose();
    }
  }, [location.pathname, lastPath, open, onClose]);

  const groups = ['Mulai', 'Belajar', 'Coba & Interaksi', 'Lainnya'] as const;

  return (
    <dialog
      ref={ref}
      aria-label="Menu lengkap"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-0 ml-auto h-dvh max-h-none w-[min(100vw,26rem)] max-w-none bg-cream p-0 text-ink shadow-lift backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-ink/5 px-5 py-3">
          <Logo />
          <button type="button" onClick={onClose} className="grid size-11 place-items-center rounded-full hover:bg-lavender-50" aria-label="Tutup menu">
            <X aria-hidden className="size-6" />
          </button>
        </div>
        <nav aria-label="Semua halaman" className="flex-1 overflow-y-auto px-4 py-4">
          {groups.map((g) => (
            <div key={g} className="mb-4">
              <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-ink-soft">{g}</p>
              <ul className="space-y-1">
                {NAV_ITEMS.filter((n) => n.group === g).map((n: NavItem) => (
                  <li key={n.to}>
                    <NavLink
                      to={n.to}
                      end={n.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-2xl p-3 transition ${isActive ? 'bg-lavender-100' : 'hover:bg-white'}`
                      }
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-grape shadow-soft">
                        <n.Icon aria-hidden className="size-5" />
                      </span>
                      <span>
                        <span className="block font-bold">{n.label}</span>
                        <span className="block text-sm text-ink-soft">{n.description}</span>
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </dialog>
  );
}
