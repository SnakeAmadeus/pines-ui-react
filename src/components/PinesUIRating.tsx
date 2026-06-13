import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUIRating.scss';

export type RatingLabelPosition = 'top' | 'bottom' | 'left' | 'right' | 'none';
export type RatingVariant = 'default' | 'gold' | 'heart';

const STAR_SOLID =
  'M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z';
const STAR_OUTLINE =
  'M128,189.09l54.72,33.65a8.4,8.4,0,0,0,12.52-9.17l-14.88-62.79,48.7-42A8.46,8.46,0,0,0,224.27,94L160.36,88.8,135.74,29.2a8.36,8.36,0,0,0-15.48,0L95.64,88.8,31.73,94a8.46,8.46,0,0,0-4.79,14.83l48.7,42L60.76,213.57a8.4,8.4,0,0,0,12.52,9.17Z';
const HEART =
  'M128,224S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32a54,54,0,0,1,54,54C232,168,128,224,128,224Z';

function StarIcon({ variant, filled }: { variant: RatingVariant; filled: boolean }) {
  const className = cx('pines-rating__icon', filled ? 'pines-rating__icon--on' : 'pines-rating__icon--off');
  if (variant === 'heart') {
    return (
      <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
        {filled && <path d={HEART} fill="currentColor" opacity="0.2" />}
        <path d={HEART} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={16} />
      </svg>
    );
  }
  if (variant === 'gold') {
    // both states are a solid star; only the color differs (set in CSS)
    return (
      <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
        <path d={STAR_SOLID} fill="currentColor" />
      </svg>
    );
  }
  // default: outline when empty, solid when filled
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
      {filled ? (
        <path d={STAR_SOLID} fill="currentColor" />
      ) : (
        <path d={STAR_OUTLINE} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={16} />
      )}
    </svg>
  );
}

export interface RatingProps {
  /** Number of stars. */
  maxStars?: number;
  /** Controlled rating value — bind this to your own React state. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  disabled?: boolean;
  /** Show the reset button (default false). */
  showReset?: boolean;
  /** Where the rating label sits; 'none' hides it. */
  labelPosition?: RatingLabelPosition;
  /**
   * The label content; a function receives the current rating. Defaults to
   * "Rated N Stars".
   */
  label?: ReactNode | ((value: number) => ReactNode);
  /** Visual style: outline stars, solid gold stars, or pink hearts. */
  variant?: RatingVariant;
  className?: string;
}

/**
 * A star (or heart) rating input with an optional label and reset.
 *
 * @example
 * ```tsx
 * const [stars, setStars] = useState(0);
 *
 * <Rating
 *   maxStars={5}
 *   value={stars}
 *   onValueChange={setStars}
 *   labelPosition="top"
 *   showReset
 * />
 * ```
 */
export function Rating({
  maxStars = 5,
  value,
  defaultValue = 0,
  onValueChange,
  disabled = false,
  showReset = false,
  labelPosition = 'top',
  label,
  variant = 'default',
  className,
}: RatingProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const [hovered, setHovered] = useState<number | null>(null);
  const [showRated, setShowRated] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stars = hovered ?? current;

  useEffect(() => () => clearTimeout(timer.current), []);

  const setValue = (next: number) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const rate = (star: number) => {
    if (disabled) return;
    setValue(star);
    setShowRated(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShowRated(false), 2000);
  };

  const labelContent =
    typeof label === 'function' ? label(current) : label ?? `Rated ${current} Stars`;

  // heart's reset is a small X anchored to the right of the stars; the others
  // sit below — either way the absolutely-positioned label never moves it
  const heartReset = variant === 'heart';
  const resetVisible = showReset && (!heartReset || current > 0);

  const resetButton = resetVisible && (
    <button
      type="button"
      className={cx('pines-rating__reset', `pines-rating__reset--${variant}`)}
      aria-label="Reset rating"
      onClick={() => {
        if (!disabled) setValue(0);
      }}
    >
      {heartReset ? (
        <svg className="pines-rating__reset-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
          <line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={16} />
          <line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={16} />
        </svg>
      ) : (
        <>
          <svg className="pines-rating__reset-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
            <polyline points="24 56 24 104 72 104" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={24} />
            <path d="M67.59,192A88,88,0,1,0,65.77,65.77L24,104" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={24} />
          </svg>
          <span>Reset</span>
        </>
      )}
    </button>
  );

  return (
    <div
      className={cx(
        'pines-rating',
        `pines-rating--${variant}`,
        `pines-rating--label-${labelPosition}`,
        className,
      )}
    >
      <div className="pines-rating__group">
        {labelPosition !== 'none' && (
          <div className={cx('pines-rating__rated', showRated && 'pines-rating__rated--visible')}>
            {labelContent}
          </div>
        )}
        <ul className="pines-rating__stars">
          {Array.from({ length: maxStars }, (_, i) => i + 1).map((star) => (
            <li
              key={star}
              className={cx('pines-rating__star', disabled && 'pines-rating__star--disabled')}
              onMouseOver={() => !disabled && setHovered(star)}
              onMouseLeave={() => !disabled && setHovered(null)}
              onClick={() => rate(star)}
            >
              <StarIcon variant={variant} filled={star <= stars} />
            </li>
          ))}
        </ul>
        {heartReset && resetButton}
      </div>
      {!heartReset && resetButton}
    </div>
  );
}
