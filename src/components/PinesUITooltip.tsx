import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUITooltip.scss';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  /** The text shown inside the tooltip bubble. */
  text: ReactNode;
  position?: TooltipPosition;
  /** Show the small arrow pointing at the trigger. */
  arrow?: boolean;
  /** The trigger element(s) the tooltip is attached to. */
  children: ReactNode;
}

export function Tooltip({
  text,
  position = 'top',
  arrow = true,
  className,
  children,
  ...rest
}: TooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className={cx('pines-tooltip', className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      {...rest}
    >
      <div
        role="tooltip"
        className={cx(
          'pines-tooltip__bubble-wrap',
          `pines-tooltip__bubble-wrap--${position}`,
          visible && 'pines-tooltip__bubble-wrap--visible',
        )}
      >
        <div className="pines-tooltip__bubble">
          <p className="pines-tooltip__text">{text}</p>
          {arrow && (
            <div className={cx('pines-tooltip__arrow-wrap', `pines-tooltip__arrow-wrap--${position}`)}>
              <div className={cx('pines-tooltip__arrow', `pines-tooltip__arrow--${position}`)} />
            </div>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
