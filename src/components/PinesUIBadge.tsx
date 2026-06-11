import type { HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIBadge.scss';

export type BadgeProps = HTMLAttributes<HTMLSpanElement>;

export function Badge({ className, ...rest }: BadgeProps) {
  return <span className={cx('pines-badge', className)} {...rest} />;
}
