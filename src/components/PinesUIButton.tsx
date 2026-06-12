import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIButton.scss';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button background; any CSS color value. Defaults to the Pines dark look. */
  bgColor?: string;
  /** Button text/icon color; any CSS color value. Defaults to white. */
  textColor?: string;
}

export function Button({ bgColor, textColor, className, style, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('pines-button', bgColor && 'pines-button--custom-bg', className)}
      style={{
        ...(bgColor ? { backgroundColor: bgColor } : null),
        ...(textColor ? { color: textColor } : null),
        ...style,
      }}
      {...rest}
    />
  );
}
