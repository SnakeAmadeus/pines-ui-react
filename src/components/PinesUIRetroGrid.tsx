import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIRetroGrid.scss';

export interface RetroGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Perspective tilt of the grid plane, in degrees. */
  angle?: number;
  /** Seconds for one scroll loop. */
  duration?: number;
}

/**
 * An animated retro perspective-grid background.
 *
 * @example
 * ```tsx
 * <RetroGrid angle={60} duration={15}>
 *   <h1>Retro-Grid</h1>
 * </RetroGrid>
 * ```
 */
export function RetroGrid({ angle = 60, duration = 15, className, children, ...rest }: RetroGridProps) {
  return (
    <div
      className={cx('pines-retro-grid', className)}
      style={{ '--pines-retro-grid-duration': `${duration}s` } as CSSProperties}
      {...rest}
    >
      {children && <div className="pines-retro-grid__content">{children}</div>}
      <div className="pines-retro-grid__perspective">
        <div className="pines-retro-grid__plane" style={{ transform: `rotateX(${angle}deg)` }}>
          <div className="pines-retro-grid__grid" />
        </div>
        <div className="pines-retro-grid__fade" />
      </div>
    </div>
  );
}
