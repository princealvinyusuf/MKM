import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 select-none ' +
  'disabled:opacity-50 disabled:cursor-not-allowed motion-safe:active:scale-[0.97] focus-visible:outline-none ' +
  'focus-visible:ring-4 focus-visible:ring-grape/35 text-center';

const variants: Record<Variant, string> = {
  primary: 'bg-grape text-white shadow-soft hover:bg-grape-dark hover:shadow-lift',
  secondary: 'bg-white text-grape ring-2 ring-grape/25 hover:ring-grape hover:bg-lavender-50',
  soft: 'bg-lavender-100 text-grape-dark hover:bg-lavender/40',
  ghost: 'text-grape hover:bg-lavender-50',
  danger: 'bg-white text-coral-dark ring-2 ring-coral-dark/30 hover:bg-blush-50 hover:ring-coral-dark',
};

const sizes: Record<Size, string> = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-12 px-5 text-[0.95rem]',
  lg: 'min-h-14 px-7 text-base',
};

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', icon, className = '', children, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      {children}
    </button>
  );
});

interface LinkButtonProps {
  to: string;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function LinkButton({ to, variant = 'primary', size = 'md', icon, iconRight, className = '', children }: LinkButtonProps) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)}>
      {icon}
      {children}
      {iconRight}
    </Link>
  );
}
