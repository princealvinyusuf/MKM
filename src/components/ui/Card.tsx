import type { ReactNode } from 'react';
import { Info, Lightbulb, AlertTriangle, Heart } from 'lucide-react';

export function Card({
  children,
  className = '',
  tone = 'white',
  as: Tag = 'div',
  role,
}: {
  children: ReactNode;
  className?: string;
  tone?: 'white' | 'blush' | 'mint' | 'lavender' | 'sun';
  as?: 'div' | 'article' | 'section' | 'li';
  role?: string;
}) {
  const tones = {
    white: 'bg-white ring-1 ring-ink/5',
    blush: 'bg-blush-50 ring-1 ring-blush',
    mint: 'bg-mint-50 ring-1 ring-mint',
    lavender: 'bg-lavender-50 ring-1 ring-lavender-100',
    sun: 'bg-[#fff6e3] ring-1 ring-sun',
  };
  return (
    <Tag role={role} className={`rounded-[var(--radius-card)] p-5 shadow-soft sm:p-6 ${tones[tone]} ${className}`}>
      {children}
    </Tag>
  );
}

export function Section({
  children,
  className = '',
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  extra,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: 'left' | 'center';
  extra?: ReactNode;
}) {
  return (
    <div className={`mb-7 max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-2 text-sm font-bold uppercase tracking-wider text-grape">{eyebrow}</p>}
      <h2 id={id} className="text-2xl font-extrabold sm:text-3xl">
        {title}
      </h2>
      {description && <div className="mt-3 text-ink-soft sm:text-lg">{description}</div>}
      {extra && <div className={`mt-3 flex flex-wrap gap-2 ${align === 'center' ? 'justify-center' : ''}`}>{extra}</div>}
    </div>
  );
}

const calloutMeta = {
  info: { Icon: Info, cls: 'bg-lavender-50 ring-lavender-100 text-ink', iconCls: 'text-grape' },
  tip: { Icon: Lightbulb, cls: 'bg-mint-50 ring-mint text-ink', iconCls: 'text-mint-dark' },
  important: { Icon: AlertTriangle, cls: 'bg-[#fff6e3] ring-sun text-ink', iconCls: 'text-[#8a5a00]' },
  care: { Icon: Heart, cls: 'bg-blush-50 ring-blush text-ink', iconCls: 'text-coral-dark' },
};

export function Callout({
  type = 'info',
  title,
  children,
  className = '',
}: {
  type?: keyof typeof calloutMeta;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const m = calloutMeta[type];
  return (
    <div className={`flex gap-3 rounded-2xl p-4 ring-1 sm:p-5 ${m.cls} ${className}`} role="note">
      <m.Icon aria-hidden className={`mt-0.5 size-5 shrink-0 ${m.iconCls}`} />
      <div className="text-sm leading-relaxed sm:text-[0.95rem]">
        {title && <p className="mb-1 font-bold">{title}</p>}
        {children}
      </div>
    </div>
  );
}
