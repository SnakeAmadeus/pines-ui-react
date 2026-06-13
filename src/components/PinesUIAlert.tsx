import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUIAlert.scss';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional leading icon, rendered absolutely in the top-left corner. */
  icon?: ReactNode;
}

/**
 * A callout box that draws attention to a short, important message.
 *
 * @example
 * ```tsx
 * <Alert icon={<TerminalIcon />}>
 *   <AlertTitle>Alert Message Headline</AlertTitle>
 *   <AlertDescription>This is the subtext for your alert.</AlertDescription>
 * </Alert>
 * ```
 */
export function Alert({ icon, className, children, ...rest }: AlertProps) {
  return (
    <div className={cx('pines-alert', icon ? 'pines-alert--with-icon' : null, className)} {...rest}>
      {icon && <span className="pines-alert__icon">{icon}</span>}
      {children}
    </div>
  );
}

/**
 * The bold heading line of an `Alert`.
 */
export function AlertTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h5 className={cx('pines-alert__title', className)} {...rest} />;
}

/**
 * The supporting body text of an `Alert`.
 */
export function AlertDescription({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-alert__description', className)} {...rest} />;
}
