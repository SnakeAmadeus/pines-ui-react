import { useEffect, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUIBanner.scss';

export interface BannerProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional icon shown before the lead text. */
  icon?: ReactNode;
  /** Bold lead text (e.g. "New Feature"). */
  lead?: ReactNode;
  /** Link target for the banner message. */
  href?: string;
  /** Controls the banner's visibility programmatically. Default false. */
  bannerVisible?: boolean;
  /** Delay in ms before the banner slides in once bannerVisible is true. */
  bannerVisibleAfter?: number;
  /** Called when the close button is pressed. */
  onClose?: () => void;
}

/**
 * A dismissible full-width announcement bar that slides in and out.
 *
 * @example
 * ```tsx
 * const [visible, setVisible] = useState(true);
 *
 * <Banner
 *   lead="New Feature"
 *   icon={<MagicIcon />}
 *   href="/changelog"
 *   bannerVisible={visible}
 *   bannerVisibleAfter={300}
 *   onClose={() => setVisible(false)}
 * >
 *   Click here to learn about our latest feature
 * </Banner>
 * ```
 */
export function Banner({
  icon,
  lead,
  href = '#',
  bannerVisible = false,
  bannerVisibleAfter = 300,
  onClose,
  className,
  children,
  ...rest
}: BannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (bannerVisible) {
      const t = setTimeout(() => setVisible(true), bannerVisibleAfter);
      return () => clearTimeout(t);
    }
    setVisible(false);
  }, [bannerVisible, bannerVisibleAfter]);

  return (
    <div
      className={cx('pines-banner', visible && 'pines-banner--visible', className)}
      {...rest}
    >
      {/* the slide animation happens inside this clipped wrapper, so the
          banner never paints outside its own container */}
      <div className="pines-banner__slide">
        <div className="pines-banner__inner">
          <a href={href} className="pines-banner__message">
            <span className="pines-banner__lead">
              {icon && <span className="pines-banner__icon">{icon}</span>}
              {lead && <strong className="pines-banner__lead-text">{lead}</strong>}
              <span className="pines-banner__divider" />
            </span>
            <span className="pines-banner__text">{children}</span>
          </a>
          <button
            type="button"
            aria-label="Close banner"
            className="pines-banner__close"
            onClick={() => {
              setVisible(false);
              onClose?.();
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
