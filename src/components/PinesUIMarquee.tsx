import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIMarquee.scss';

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  /** Seconds for one full loop. */
  duration?: number;
  /** Show the fading gradient masks at both edges. */
  fade?: boolean;
}

export function Marquee({ duration = 20, fade = true, className, children, ...rest }: MarqueeProps) {
  return (
    <div
      className={cx('pines-marquee', className)}
      style={{ '--pines-marquee-duration': `${duration}s` } as CSSProperties}
      {...rest}
    >
      <div className="pines-marquee__viewport">
        {fade && (
          <>
            <div className="pines-marquee__fade pines-marquee__fade--left" />
            <div className="pines-marquee__fade pines-marquee__fade--right" />
          </>
        )}
        <div className="pines-marquee__content">
          <div className="pines-marquee__item">{children}</div>
          <div className="pines-marquee__item" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
