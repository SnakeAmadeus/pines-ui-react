import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIButton.scss';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 'primary' = solid dark button, 'secondary' = white bordered button. */
  variant?: 'primary' | 'secondary';
}

export function Button({ variant = 'primary', className, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('pines-button', `pines-button--${variant}`, className)}
      {...rest}
    />
  );
}
