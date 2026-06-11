import type { InputHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIRangeSlider.scss';

export type RangeSliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

export function RangeSlider({ className, ...rest }: RangeSliderProps) {
  return <input type="range" className={cx('pines-range-slider', className)} {...rest} />;
}
