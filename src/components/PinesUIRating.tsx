import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUIRating.scss';

export type RatingLabelPosition = 'top' | 'bottom' | 'left' | 'right' | 'none';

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
  className?: string;
}

export function Rating({
  maxStars = 5,
  value,
  defaultValue = 0,
  onValueChange,
  disabled = false,
  showReset = false,
  labelPosition = 'top',
  label,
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

  return (
    <div className={cx('pines-rating', `pines-rating--label-${labelPosition}`, className)}>
      {/* label + stars stay grouped so the label anchors to the stars; the
          reset button below is a separate sibling and never shifts it */}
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
              {star > stars ? (
                <svg className="pines-rating__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
                  <path
                    d="M128,189.09l54.72,33.65a8.4,8.4,0,0,0,12.52-9.17l-14.88-62.79,48.7-42A8.46,8.46,0,0,0,224.27,94L160.36,88.8,135.74,29.2a8.36,8.36,0,0,0-15.48,0L95.64,88.8,31.73,94a8.46,8.46,0,0,0-4.79,14.83l48.7,42L60.76,213.57a8.4,8.4,0,0,0,12.52,9.17Z"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={16}
                  />
                </svg>
              ) : (
                <svg
                  className="pines-rating__icon pines-rating__icon--filled"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 256 256"
                >
                  <path d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      </div>
      {showReset && (
        <button
          type="button"
          className="pines-rating__reset"
          onClick={() => {
            if (!disabled) setValue(0);
          }}
        >
            <svg className="pines-rating__reset-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
              <polyline
                points="24 56 24 104 72 104"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={24}
              />
              <path
                d="M67.59,192A88,88,0,1,0,65.77,65.77L24,104"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={24}
              />
            </svg>
            <span>Reset</span>
          </button>
      )}
    </div>
  );
}
