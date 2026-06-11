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
  /** Delay in ms before the banner slides in. */
  showAfter?: number;
  /** Called when the close button is pressed. */
  onClose?: () => void;
}

export function Banner({
  icon,
  lead,
  href = '#',
  showAfter = 300,
  onClose,
  className,
  children,
  ...rest
}: BannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), showAfter);
    return () => clearTimeout(t);
  }, [showAfter]);

  return (
    <div
      className={cx('pines-banner', visible && 'pines-banner--visible', className)}
      {...rest}
    >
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
  );
}
