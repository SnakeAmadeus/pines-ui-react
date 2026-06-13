import { useState, type CSSProperties, type InputHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIRangeSlider.scss';

export type RangeSliderSize = 'small' | 'medium' | 'large';
export type RangeSliderValuePosition = 'left' | 'right' | 'top' | 'bottom';

export interface RangeSliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Track thickness; 'medium' matches the Progress bar height. */
  size?: RangeSliderSize;
  /** Unfilled track color; any CSS color. Default neutral. */
  trackColor?: string;
  /** Thumb (and filled track) color; any CSS color. Default blue. */
  thumbColor?: string;
  /** Where to display the current value; omit to hide it. */
  valuePosition?: RangeSliderValuePosition;
}

/**
 * A draggable slider for picking a numeric value within a range.
 *
 * @example
 * ```tsx
 * <RangeSlider
 *   min={0}
 *   max={100}
 *   value={v}
 *   onChange={(e) => setV(Number(e.target.value))}
 *   size="medium"
 *   trackColor="#e5e5e5"
 *   thumbColor="#2563eb"
 *   valuePosition="right"
 * />
 * ```
 */
export function RangeSlider({
  size = 'medium',
  trackColor,
  thumbColor,
  valuePosition,
  value,
  defaultValue,
  onChange,
  className,
  style,
  ...rest
}: RangeSliderProps) {
  // tracked internally so the value label can render even when uncontrolled
  const initial = value ?? defaultValue ?? 0;
  const [internal, setInternal] = useState<number | string>(
    Array.isArray(initial) ? (initial[0] ?? 0) : (initial as number | string),
  );
  const current = value !== undefined ? value : internal;

  const cssVars = {
    ...(trackColor ? { '--pines-slider-track': trackColor } : null),
    ...(thumbColor ? { '--pines-slider-thumb': thumbColor } : null),
  } as CSSProperties;

  const input = (
    <input
      type="range"
      className={cx('pines-range-slider', `pines-range-slider--${size}`, !valuePosition && className)}
      value={current}
      onChange={(e) => {
        if (value === undefined) setInternal(e.target.value);
        onChange?.(e);
      }}
      style={valuePosition ? undefined : { ...cssVars, ...style }}
      {...rest}
    />
  );

  if (!valuePosition) return input;

  return (
    <div
      className={cx('pines-range-slider-wrap', `pines-range-slider-wrap--${valuePosition}`, className)}
      style={{ ...cssVars, ...style }}
    >
      <span className="pines-range-slider-wrap__value">{current}</span>
      {input}
    </div>
  );
}
