import { useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUITooltip.scss';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  /** The text shown inside the tooltip bubble. */
  text: ReactNode;
  position?: TooltipPosition;
  /** Show the small arrow pointing at the trigger. */
  arrow?: boolean;
  /** Bubble (and arrow) background color. Defaults to the near-black bubble. */
  bgColor?: string;
  /** Text color inside the bubble. Defaults to white. */
  textColor?: string;
  /** The trigger element(s) the tooltip is attached to. */
  children: ReactNode;
}

/**
 * A small label that appears on hover or focus, in any of four positions.
 *
 * @example
 * ```tsx
 * <Tooltip text="Tooltip text" position="top" arrow bgColor="#171717" textColor="#fff">
 *   <span>hover me</span>
 * </Tooltip>
 * ```
 */
export function Tooltip({
  text,
  position = 'top',
  arrow = true,
  bgColor,
  textColor,
  className,
  style,
  children,
  ...rest
}: TooltipProps) {
  const [visible, setVisible] = useState(false);

  const mergedStyle: CSSProperties = { ...style };
  if (bgColor) (mergedStyle as Record<string, string>)['--pines-tooltip-bg'] = bgColor;
  if (textColor) (mergedStyle as Record<string, string>)['--pines-tooltip-color'] = textColor;

  return (
    <div
      className={cx('pines-tooltip', className)}
      style={mergedStyle}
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
