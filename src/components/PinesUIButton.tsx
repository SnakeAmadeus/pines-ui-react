import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIButton.scss';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button background; any CSS color value. Defaults to the Pines dark look. */
  bgColor?: string;
  /** Button text/icon color; any CSS color value. Defaults to white. */
  textColor?: string;
}

/**
 * A styled button supporting an icon and custom background/text colors.
 *
 * @example
 * ```tsx
 * <Button>Button</Button>
 * <Button bgColor="#2563eb" textColor="#fff" onClick={…}>
 *   <PlusIcon /> New item
 * </Button>
 * <Button>Next <ArrowIcon /></Button>
 * ```
 */
export function Button({ bgColor, textColor, className, style, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('pines-button', bgColor && 'pines-button--custom-bg', className)}
      style={{
        ...(bgColor ? { backgroundColor: bgColor } : null),
        ...(textColor ? { color: textColor } : null),
        ...style,
      }}
      {...rest}
    />
  );
}
