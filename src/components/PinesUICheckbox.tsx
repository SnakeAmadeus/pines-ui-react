import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUICheckbox.scss';

export interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Label rendered next to the box. */
  children?: ReactNode;
}

export function Checkbox({ children, className, id, ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={cx('pines-checkbox', className)}>
      <input id={inputId} type="checkbox" className="pines-checkbox__input" {...rest} />
      {children && (
        <label htmlFor={inputId} className="pines-checkbox__label">
          {children}
        </label>
      )}
    </div>
  );
}
