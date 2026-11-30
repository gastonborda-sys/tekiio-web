import type { ButtonHTMLAttributes, ReactNode } from 'react';
import s from './Button.module.css';
// ref: reference/ds/bundle.js:L25-L60 (Button) · Main.dc.html:L51-L53 · capturas: botones en todas las vistas
export type ButtonProps = {
  variant?: 'primary' | 'accent' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Spinner = () => (
  <svg className={s.spin} width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
    <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="2.2" />
    <path d="M9 2a7 7 0 0 1 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export function Button({ variant = 'primary', size = 'md', loading = false, disabled, children, className, ...rest }: ButtonProps) {
  return (
    <button type="button" {...rest} disabled={disabled || loading} aria-busy={loading || undefined}
      className={[s.btn, s[size], s[variant], className].filter(Boolean).join(' ')}>
      <span>{children}</span>
      <span className={s.node} aria-hidden="true">{loading ? <Spinner /> : <Arrow />}</span>
    </button>
  );
}
