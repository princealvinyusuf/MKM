import { Check } from 'lucide-react';
import { LIFE_STAGES } from '../../content/types';
import { useLifeStage } from '../../hooks/useLifeStage';

/**
 * Pilihan kategori konten berdasarkan tahap kehidupan.
 * Tidak mengumpulkan tanggal lahir/usia. Disimpan lokal & bisa dihapus.
 */
export function StageSelector({ compact = false }: { compact?: boolean }) {
  const { stage, setStage } = useLifeStage();
  return (
    <fieldset>
      <legend className={`font-bold ${compact ? 'text-base' : 'text-lg'}`}>Konten untuk siapa?</legend>
      <p className="mt-1 text-sm text-ink-soft">
        Pilih yang paling cocok supaya tips & cerita lebih relevan. Tidak perlu memasukkan usia — boleh dilewati.
      </p>
      <div className={`mt-3 grid gap-3 ${compact ? 'sm:grid-cols-3' : 'sm:grid-cols-3'}`}>
        {LIFE_STAGES.map((s) => {
          const active = stage === s.id;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={active}
              onClick={() => setStage(active ? null : s.id)}
              className={`relative flex items-start gap-3 rounded-2xl p-4 text-left ring-2 transition ${
                active ? 'bg-lavender-50 ring-grape' : 'bg-white ring-ink/10 hover:ring-lavender'
              }`}
            >
              <span className="text-2xl" aria-hidden>
                {s.emoji}
              </span>
              <span>
                <span className="block font-bold leading-tight">{s.label}</span>
                <span className="block text-xs text-ink-soft">{s.range}</span>
                {!compact && <span className="mt-1 block text-sm text-ink-soft">{s.description}</span>}
              </span>
              {active && (
                <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-grape text-white">
                  <Check aria-hidden className="size-4" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
