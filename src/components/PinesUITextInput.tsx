import type { InputHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUITextInput.scss';

export type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

export function TextInput({ className, type = 'text', ...rest }: TextInputProps) {
  return <input type={type} className={cx('pines-text-input', className)} {...rest} />;
}
