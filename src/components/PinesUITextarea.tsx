import type { CSSProperties, TextareaHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUITextarea.scss';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Grow the textarea to fit its content as the user types. */
  autoResize?: boolean;
  /** Let the user drag-resize the textarea. Ignored when autoResize is on. */
  resizable?: boolean;
  /** Minimum height (a number is treated as px). Overrides the default floor. */
  minHeight?: number | string;
  /** Maximum height (a number is treated as px). Content scrolls past it. */
  maxHeight?: number | string;
}

const toLength = (value: number | string): string =>
  typeof value === 'number' ? `${value}px` : value;

/**
 * A styled multi-line text input with optional auto-resize and min/max height.
 *
 * @example
 * ```tsx
 * // drag-resizable, bounded by min/max height
 * <Textarea placeholder="Type your message here." resizable minHeight={80} maxHeight={200} />
 *
 * // or grow automatically with the content (scrolls once it hits maxHeight)
 * <Textarea placeholder="Type your message here." autoResize maxHeight={200} />
 * ```
 */
export function Textarea({
  autoResize = false,
  resizable = false,
  minHeight,
  maxHeight,
  className,
  style,
  onInput,
  ...rest
}: TextareaProps) {
  const mergedStyle: CSSProperties = { ...style };
  if (minHeight != null) mergedStyle.minHeight = toLength(minHeight);
  if (maxHeight != null) mergedStyle.maxHeight = toLength(maxHeight);

  return (
    <textarea
      className={cx(
        'pines-textarea',
        autoResize && 'pines-textarea--auto-resize',
        !autoResize && resizable && 'pines-textarea--resizable',
        className,
      )}
      style={mergedStyle}
      onInput={(event) => {
        if (autoResize) {
          const el = event.currentTarget;
          el.style.height = 'auto';
          el.style.height = `${el.scrollHeight}px`;
          // when capped by maxHeight, let the overflow scroll instead of clip
          el.style.overflowY = el.scrollHeight > el.clientHeight ? 'auto' : 'hidden';
        }
        onInput?.(event);
      }}
      {...rest}
    />
  );
}
