import type { HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIBadge.scss';

export type BadgeSize = 'small' | 'medium' | 'large';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Badge background; any CSS color value. Defaults to black. */
  bgColor?: string;
  /** Badge text color; any CSS color value. Defaults to white. */
  textColor?: string;
  /** 'small' is the original Pines look. */
  size?: BadgeSize;
}

/**
 * A small inline label for counts, statuses, or tags.
 *
 * @example
 * ```tsx
 * <Badge>Badge</Badge>
 * <Badge bgColor="#2563eb" textColor="#fff" size="medium">New</Badge>
 * ```
 */
export function Badge({ bgColor, textColor, size = 'small', className, style, ...rest }: BadgeProps) {
  return (
    <span
      className={cx('pines-badge', `pines-badge--${size}`, className)}
      style={{
        ...(bgColor ? { backgroundColor: bgColor } : null),
        ...(textColor ? { color: textColor } : null),
        ...style,
      }}
      {...rest}
    />
  );
}
