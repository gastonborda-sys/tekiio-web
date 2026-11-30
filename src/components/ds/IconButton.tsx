import type { ButtonHTMLAttributes, ReactNode } from 'react';
import s from './IconButton.module.css';
// ref: reference/ds/bundle.js:L114-L128 (IconButton) · objetivo táctil 44 px, label obligatorio
export type IconButtonProps = { label: string; icon: ReactNode; variant?: 'ghost' | 'solid' | 'outline'; size?: number } &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'>;
export function IconButton({ label, icon, variant = 'ghost', size = 44, className, style, ...rest }: IconButtonProps) {
  return (
    <button type="button" {...rest} aria-label={label} className={[s.ib, s[variant], className].filter(Boolean).join(' ')}
      style={{ width: size, height: size, ...style }}>{icon}</button>
  );
}
