import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

/** Dialog modal aksesibel berbasis elemen <dialog> native (fokus terkunci, Esc menutup). */
export function Modal({
  open,
  onClose,
  title,
  children,
  labelId = 'modal-title',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  labelId?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    } else if (!open && d.open) {
      if (typeof d.close === 'function') d.close();
      else d.removeAttribute('open');
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-auto w-[min(92vw,28rem)] rounded-[var(--radius-panel)] bg-white p-0 text-ink shadow-lift backdrop:bg-ink/40 backdrop:backdrop-blur-sm open:motion-safe:animate-pop"
    >
      <div className="relative p-6 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full text-ink-soft hover:bg-lavender-50"
          aria-label="Tutup"
        >
          <X aria-hidden className="size-5" />
        </button>
        <h2 id={labelId} className="pr-10 text-xl font-extrabold">
          {title}
        </h2>
        <div className="mt-3">{children}</div>
      </div>
    </dialog>
  );
}
