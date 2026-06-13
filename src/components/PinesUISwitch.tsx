import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUISwitch.scss';

export interface SwitchProps {
  /** Controlled checked state (the official switchOn). */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Track color when on; any CSS color. Default blue. */
  onColor?: string;
  /** Label rendered next to the switch. Style it yourself via its content. */
  children?: ReactNode;
  className?: string;
  name?: string;
}

/**
 * An on/off toggle switch with a customizable active color.
 *
 * @example
 * ```tsx
 * <Switch defaultChecked onCheckedChange={…} onColor="#16a34a">
 *   <span style={{ color: '#16a34a' }}>Enable Feature</span>
 * </Switch>
 * ```
 */
export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  onColor,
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
        style={
          onColor && isOn ? ({ backgroundColor: onColor } as CSSProperties) : undefined
        }
      >
        <span className="pines-switch__thumb" />
      </button>
      {children && (
        <label id={id} onClick={toggle} className="pines-switch__label">
          {children}
        </label>
      )}
    </div>
  );
}
