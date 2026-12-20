import { useId } from 'react';

export type MascotMood = 'happy' | 'wave' | 'cheer' | 'calm' | 'think';

/**
 * "Temi" — mascot orisinal Teman 4 Jam: sahabat berbentuk jam weker yang ramah.
 * Seluruh bentuk digambar manual (SVG), tanpa aset pihak ketiga.
 */
export function Mascot({
  mood = 'happy',
  className = '',
  title,
}: {
  mood?: MascotMood;
  className?: string;
  title?: string;
}) {
  const id = useId();
  const eyesClosed = mood === 'calm';
  return (
    <svg
      viewBox="0 0 200 210"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-labelledby={title ? `${id}-t` : undefined}
    >
      {title && <title id={`${id}-t`}>{title}</title>}
      <defs>
        <radialGradient id={`${id}-body`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#C6AAE6" />
          <stop offset="100%" stopColor="#8E66BF" />
        </radialGradient>
      </defs>
      {/* bayangan */}
      <ellipse cx="100" cy="200" rx="52" ry="7" fill="#30283B" opacity="0.08" />
      {/* lonceng weker */}
      <circle cx="48" cy="44" r="20" fill="#CDEEE5" stroke="#744AA3" strokeWidth="4" />
      <circle cx="152" cy="44" r="20" fill="#CDEEE5" stroke="#744AA3" strokeWidth="4" />
      {/* kaki */}
      <path d="M70 178 L60 194" stroke="#744AA3" strokeWidth="7" strokeLinecap="round" />
      <path d="M130 178 L140 194" stroke="#744AA3" strokeWidth="7" strokeLinecap="round" />
      {/* lengan */}
      {mood === 'cheer' ? (
        <>
          <path d="M30 104 Q14 78 22 56" stroke="#744AA3" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M170 104 Q186 78 178 56" stroke="#744AA3" strokeWidth="8" fill="none" strokeLinecap="round" />
        </>
      ) : mood === 'wave' ? (
        <>
          <path d="M30 116 Q16 130 22 146" stroke="#744AA3" strokeWidth="8" fill="none" strokeLinecap="round" />
          <g className="origin-[170px_110px] motion-safe:animate-wiggle">
            <path d="M170 110 Q190 92 184 66" stroke="#744AA3" strokeWidth="8" fill="none" strokeLinecap="round" />
          </g>
        </>
      ) : mood === 'think' ? (
        <>
          <path d="M30 116 Q16 130 22 146" stroke="#744AA3" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M168 120 Q150 140 128 134" stroke="#744AA3" strokeWidth="8" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M30 116 Q14 128 20 146" stroke="#744AA3" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M170 116 Q186 128 180 146" stroke="#744AA3" strokeWidth="8" fill="none" strokeLinecap="round" />
        </>
      )}
      {/* badan */}
      <circle cx="100" cy="112" r="76" fill={`url(#${id}-body)`} />
      <circle cx="100" cy="112" r="60" fill="#FFFCFA" />
      {/* penanda jam */}
      <circle cx="100" cy="60" r="4" fill="#AD8BD5" />
      <circle cx="152" cy="112" r="4" fill="#AD8BD5" />
      <circle cx="100" cy="164" r="4" fill="#AD8BD5" />
      <circle cx="48" cy="112" r="4" fill="#AD8BD5" />
      {/* jarum jam kecil sebagai jambul */}
      <path d="M100 52 L100 30" stroke="#744AA3" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="26" r="7" fill="#F9D9E8" stroke="#744AA3" strokeWidth="4" />
      {/* mata */}
      {eyesClosed ? (
        <>
          <path d="M72 108 Q80 100 88 108" stroke="#30283B" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M112 108 Q120 100 128 108" stroke="#30283B" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="80" cy="106" rx="7" ry="9" fill="#30283B" />
          <ellipse cx="120" cy="106" rx="7" ry="9" fill="#30283B" />
          <circle cx="82.5" cy="102.5" r="2.6" fill="#fff" />
          <circle cx="122.5" cy="102.5" r="2.6" fill="#fff" />
        </>
      )}
      {/* pipi */}
      <ellipse cx="66" cy="124" rx="9" ry="6" fill="#F4B6D2" opacity="0.85" />
      <ellipse cx="134" cy="124" rx="9" ry="6" fill="#F4B6D2" opacity="0.85" />
      {/* mulut */}
      {mood === 'think' ? (
        <path d="M92 132 Q100 128 108 132" stroke="#30283B" strokeWidth="4" fill="none" strokeLinecap="round" />
      ) : mood === 'cheer' ? (
        <path d="M86 126 Q100 146 114 126 Z" fill="#744AA3" stroke="#30283B" strokeWidth="3" strokeLinejoin="round" />
      ) : (
        <path d="M88 128 Q100 140 112 128" stroke="#30283B" strokeWidth="4" fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
}
