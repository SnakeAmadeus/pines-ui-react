import type { TextareaHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUITextarea.scss';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Grow the textarea to fit its content as the user types. */
  autoResize?: boolean;
}

export function Textarea({ autoResize = false, className, onInput, ...rest }: TextareaProps) {
  return (
    <textarea
      className={cx('pines-textarea', autoResize && 'pines-textarea--auto-resize', className)}
      onInput={(event) => {
        if (autoResize) {
          const el = event.currentTarget;
          el.style.height = 'auto';
          el.style.height = `${el.scrollHeight}px`;
        }
        onInput?.(event);
      }}
      {...rest}
    />
  );
}
