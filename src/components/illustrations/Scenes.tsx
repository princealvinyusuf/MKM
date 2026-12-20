import { Mascot } from './Mascot';

/**
 * Ilustrasi utama beranda (editorial, orisinal): seorang remaja perempuan bersama Temi,
 * dengan kartu pengingat dan period care kit. Semua bentuk digambar manual.
 */
export function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden>
      <svg viewBox="0 0 480 440" className="w-full">
        {/* latar blob */}
        <path
          d="M240 28c86 0 176 40 196 120s-14 170-86 214-182 50-252 8S6 252 26 170 154 28 240 28z"
          fill="#F9D9E8"
        />
        <circle cx="400" cy="90" r="34" fill="#CDEEE5" />
        <circle cx="70" cy="330" r="22" fill="#CDEEE5" />
        <path d="M60 110l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#AD8BD5" />
        <path d="M420 300l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#744AA3" opacity=".6" />

        {/* figur perempuan */}
        <g>
          {/* rambut belakang */}
          <path d="M196 118c-34 4-52 40-46 84 4 30 16 54 26 70h104c10-24 16-52 10-84-8-46-46-74-94-70z" fill="#3D2A57" />
          {/* leher */}
          <rect x="214" y="196" width="28" height="30" rx="10" fill="#E9B998" />
          {/* badan / atasan */}
          <path d="M150 400c0-90 30-172 78-172s82 82 82 172z" fill="#744AA3" />
          <path d="M206 228c8 14 36 14 44 0" stroke="#5A3785" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* tali tas */}
          <path d="M178 250 L286 380" stroke="#CDEEE5" strokeWidth="10" strokeLinecap="round" />
          {/* wajah */}
          <ellipse cx="228" cy="160" rx="44" ry="50" fill="#F2C9A9" />
          {/* poni */}
          <path d="M184 150c2-38 28-58 52-56 28 2 42 22 40 50-20-2-44-12-56-28-6 18-20 28-36 34z" fill="#3D2A57" />
          {/* mata tersenyum */}
          <path d="M208 166q7-6 14 0" stroke="#30283B" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M238 166q7-6 14 0" stroke="#30283B" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="204" cy="180" rx="7" ry="4.5" fill="#F4A6C2" opacity=".8" />
          <ellipse cx="256" cy="180" rx="7" ry="4.5" fill="#F4A6C2" opacity=".8" />
          <path d="M220 186q10 9 20 0" stroke="#30283B" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* tangan memegang ponsel */}
          <path d="M290 300 Q320 280 322 250" stroke="#744AA3" strokeWidth="26" fill="none" strokeLinecap="round" />
          <circle cx="322" cy="244" r="14" fill="#F2C9A9" />
        </g>

        {/* ponsel dengan pengingat */}
        <g transform="rotate(8 340 210)">
          <rect x="300" y="140" width="84" height="140" rx="16" fill="#30283B" />
          <rect x="306" y="150" width="72" height="120" rx="11" fill="#FFFCFA" />
          <circle cx="342" cy="196" r="26" fill="none" stroke="#EBE0F6" strokeWidth="7" />
          <path d="M342 170 a26 26 0 0 1 24 36" fill="none" stroke="#744AA3" strokeWidth="7" strokeLinecap="round" />
          <text x="342" y="201" textAnchor="middle" fontSize="15" fontWeight="800" fill="#30283B" fontFamily="system-ui, sans-serif">
            4:00
          </text>
          <rect x="318" y="236" width="48" height="16" rx="8" fill="#744AA3" />
          <rect x="326" y="242" width="32" height="4" rx="2" fill="#fff" />
        </g>
      </svg>

      {/* kartu & mascot melayang (HTML agar tajam) */}
      <div className="absolute -left-1 top-[8%] w-[30%] motion-safe:animate-float">
        <Mascot mood="wave" />
      </div>
      <div className="absolute bottom-[10%] right-[2%] rounded-2xl bg-white px-3 py-2 text-xs font-bold text-ink shadow-lift motion-safe:animate-float [animation-delay:1.2s] sm:text-sm">
        <span className="mr-1" aria-hidden>
          ✅
        </span>
        Sudah ganti, tetap nyaman!
      </div>
      <div className="absolute bottom-[22%] left-[4%] rounded-2xl bg-mint px-3 py-2 text-xs font-bold text-mint-dark shadow-soft motion-safe:animate-float [animation-delay:.6s] sm:text-sm">
        💜 Peduli diri
      </div>
    </div>
  );
}

/** Ilustrasi period care kit (pouch berisi perlengkapan). */
export function KitIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden>
      <ellipse cx="120" cy="186" rx="90" ry="8" fill="#30283B" opacity=".07" />
      {/* pembalut */}
      <rect x="44" y="40" width="46" height="96" rx="23" fill="#fff" stroke="#AD8BD5" strokeWidth="4" transform="rotate(-14 67 88)" />
      <rect x="58" y="62" width="18" height="52" rx="9" fill="#F9D9E8" transform="rotate(-14 67 88)" />
      {/* tisu */}
      <rect x="150" y="50" width="56" height="70" rx="10" fill="#CDEEE5" stroke="#1F6B57" strokeWidth="3" transform="rotate(10 178 85)" />
      <path d="M168 56 q10 -14 20 0" stroke="#1F6B57" strokeWidth="3" fill="#fff" transform="rotate(10 178 85)" />
      {/* sanitizer */}
      <rect x="104" y="34" width="32" height="64" rx="8" fill="#FFE2A8" stroke="#8a5a00" strokeWidth="3" />
      <rect x="112" y="22" width="16" height="14" rx="3" fill="#744AA3" />
      {/* pouch */}
      <path d="M28 104 h184 l-14 74 a10 10 0 0 1 -10 8 h-136 a10 10 0 0 1 -10 -8z" fill="#744AA3" />
      <path d="M28 104 h184" stroke="#5A3785" strokeWidth="8" strokeLinecap="round" />
      <circle cx="120" cy="140" r="16" fill="#F9D9E8" />
      <text x="120" y="146" textAnchor="middle" fontSize="16" fontWeight="800" fill="#744AA3" fontFamily="system-ui, sans-serif">
        4
      </text>
    </svg>
  );
}

/** Ilustrasi tangan & tetes air (kebersihan). */
export function HandsIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden>
      <circle cx="100" cy="84" r="66" fill="#CDEEE5" />
      <path d="M58 120 q-8 -40 18 -58 q10 -6 16 4 l6 30" fill="#F2C9A9" stroke="#30283B" strokeWidth="3" strokeLinejoin="round" />
      <path d="M142 120 q8 -40 -18 -58 q-10 -6 -16 4 l-6 30" fill="#E9B998" stroke="#30283B" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="84" cy="44" r="9" fill="#fff" stroke="#AD8BD5" strokeWidth="3" />
      <circle cx="118" cy="34" r="6" fill="#fff" stroke="#AD8BD5" strokeWidth="3" />
      <circle cx="134" cy="52" r="5" fill="#fff" stroke="#AD8BD5" strokeWidth="3" />
      <path d="M100 6 q10 14 0 22 q-10 -8 0 -22z" fill="#AD8BD5" />
    </svg>
  );
}
