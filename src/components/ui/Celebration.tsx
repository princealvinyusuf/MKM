import { useMemo } from 'react';

const COLORS = ['#AD8BD5', '#744AA3', '#F9D9E8', '#CDEEE5', '#FFE2A8'];

/** Animasi apresiasi ringan (confetti CSS). Otomatis minimal saat reduced motion. */
export function Celebration({ burstKey, count = 18 }: { burstKey: number; count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const dist = 70 + ((i * 37) % 60);
        return {
          dx: `${Math.cos(angle) * dist}px`,
          dy: `${Math.sin(angle) * dist - 30}px`,
          rot: `${(i * 67) % 360}deg`,
          color: COLORS[i % COLORS.length],
          round: i % 3 === 0,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burstKey, count],
  );
  if (burstKey === 0) return null;
  return (
    <span key={burstKey} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-20 size-0">
      {pieces.map((p, i) => (
        <span
          key={i}
          className={`absolute block size-2.5 motion-safe:animate-confetti motion-reduce:hidden ${p.round ? 'rounded-full' : 'rounded-sm'}`}
          style={{ background: p.color, ['--dx' as string]: p.dx, ['--dy' as string]: p.dy, ['--rot' as string]: p.rot }}
        />
      ))}
    </span>
  );
}
