import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUIAlert.scss';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional leading icon, rendered absolutely in the top-left corner. */
  icon?: ReactNode;
}

export function Alert({ icon, className, children, ...rest }: AlertProps) {
  return (
    <div className={cx('pines-alert', icon ? 'pines-alert--with-icon' : null, className)} {...rest}>
      {icon && <span className="pines-alert__icon">{icon}</span>}
      {children}
    </div>
  );
}

export function AlertTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h5 className={cx('pines-alert__title', className)} {...rest} />;
}

export function AlertDescription({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-alert__description', className)} {...rest} />;
}
