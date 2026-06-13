import {
  Children,
  isValidElement,
  type CSSProperties,
  type HTMLAttributes,
} from 'react';
import { cx } from '../internal/cx';
import './PinesUIMarquee.scss';

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  /** Seconds for one full loop (tracks may override individually). */
  duration?: number;
  /** Show the fading gradient masks at both edges. */
  fade?: boolean;
}

export interface MarqueeTrackProps extends HTMLAttributes<HTMLDivElement> {
  /** Which way this track scrolls (default 'left'). */
  slideDirection?: 'left' | 'right';
  /** Seconds for one full loop; defaults to the Marquee's duration. */
  duration?: number;
}

/**
 * One scrolling row inside a Marquee. A Marquee can stack any number of
 * tracks (each with its own direction); the container grows to fit them.
 */
export function MarqueeTrack({
  slideDirection = 'left',
  duration,
  className,
  children,
  ...rest
}: MarqueeTrackProps) {
  return (
    <div
      className={cx(
        'pines-marquee__track',
        slideDirection === 'right' && 'pines-marquee__track--right',
        className,
      )}
      style={
        duration !== undefined
          ? ({ '--pines-marquee-duration': `${duration}s` } as CSSProperties)
          : undefined
      }
      {...rest}
    >
      <div className="pines-marquee__content">
        <div className="pines-marquee__item">{children}</div>
        <div className="pines-marquee__item" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * A horizontally auto-scrolling, looping strip of content.
 *
 * @example
 * ```tsx
 * // single track (children scroll left)
 * <Marquee duration={20} fade>
 *   <span>Item one</span>
 *   <span>Item two</span>
 * </Marquee>
 *
 * // multiple tracks with their own directions
 * <Marquee duration={20}>
 *   <MarqueeTrack slideDirection="left">…</MarqueeTrack>
 *   <MarqueeTrack slideDirection="right" duration={30}>…</MarqueeTrack>
 * </Marquee>
 * ```
 */
export function Marquee({ duration = 20, fade = true, className, children, ...rest }: MarqueeProps) {
  // plain children (no explicit tracks) keep working as a single left track
  const hasTracks = Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === MarqueeTrack,
  );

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
        {hasTracks ? children : <MarqueeTrack>{children}</MarqueeTrack>}
      </div>
    </div>
  );
}
