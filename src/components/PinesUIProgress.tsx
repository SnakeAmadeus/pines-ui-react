import type { HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIProgress.scss';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Progress percentage, 0–100. */
  value: number;
}

export function Progress({ value, className, ...rest }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cx('pines-progress', className)}
      {...rest}
    >
      <span className="pines-progress__bar" style={{ width: `${clamped}%` }} />
    </div>
  );
}
