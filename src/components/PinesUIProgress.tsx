import type { HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIProgress.scss';

export type ProgressSize = 'small' | 'normal';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Progress percentage, 0–100. */
  value: number;
  /** Bar color; any CSS color. Defaults per size (normal: near-black, small: blue). */
  color?: string;
  /** 'normal' is the original 0.75rem bar; 'small' is the thinner 0.5rem variant. */
  size?: ProgressSize;
}

/**
 * A horizontal progress bar with an animated fill.
 *
 * @example
 * ```tsx
 * <Progress value={42} />
 * <Progress value={42} size="small" color="#16a34a" />
 * ```
 */
export function Progress({ value, color, size = 'normal', className, ...rest }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cx('pines-progress', `pines-progress--${size}`, className)}
      {...rest}
    >
      <span
        className="pines-progress__bar"
        style={{ width: `${clamped}%`, ...(color ? { backgroundColor: color } : null) }}
      />
    </div>
  );
}
