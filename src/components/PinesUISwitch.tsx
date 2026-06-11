import { useId, useState, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUISwitch.scss';

export interface SwitchProps {
  /** Controlled checked state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Label rendered next to the switch. */
  children?: ReactNode;
  className?: string;
  name?: string;
}

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  children,
  className,
  name,
}: SwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal;
  const id = useId();

  const toggle = () => {
    if (disabled) return;
    const next = !isOn;
    if (checked === undefined) setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <div className={cx('pines-switch', className)}>
      {name && <input type="checkbox" name={name} checked={isOn} readOnly hidden />}
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-labelledby={children ? id : undefined}
        disabled={disabled}
        onClick={toggle}
        className={cx('pines-switch__track', isOn && 'pines-switch__track--on')}
      >
        <span className="pines-switch__thumb" />
      </button>
      {children && (
        <label
          id={id}
          onClick={toggle}
          className={cx('pines-switch__label', isOn && 'pines-switch__label--on')}
        >
          {children}
        </label>
      )}
    </div>
  );
}
