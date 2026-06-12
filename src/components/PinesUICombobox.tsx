import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
} from 'react';
import { cx } from '../internal/cx';
import { useClickAway } from '../internal/useClickAway';
import './PinesUICombobox.scss';

interface ComboboxContextValue {
  selected: string | null;
  pick: (value: string) => void;
  registerLabel: (value: string, label: string) => void;
}

const ComboboxContext = createContext<ComboboxContextValue | null>(null);

export interface ComboboxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Controlled selected value. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

/**
 * The simpler hover-driven variant of Select from Pines: a button that
 * toggles a list of options, no keyboard navigation.
 */
export function Combobox({
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Select Item',
  className,
  children,
  ...rest
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState<string | null>(defaultValue ?? null);
  const labels = useRef(new Map<string, string>());
  // bump to re-render once labels have registered, so the button shows the
  // label of a defaultValue selection
  const [, setLabelsVersion] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = value !== undefined ? value : internal;

  useClickAway(rootRef, open, () => setOpen(false));

  const pick = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    setOpen(false);
  };

  const registerLabel = (val: string, label: string) => {
    if (labels.current.get(val) !== label) {
      labels.current.set(val, label);
      setLabelsVersion((v) => v + 1);
    }
  };

  const selectedLabel = selected != null ? labels.current.get(selected) ?? selected : null;

  return (
    <ComboboxContext.Provider value={{ selected, pick, registerLabel }}>
      <div ref={rootRef} className={cx('pines-combobox', className)} {...rest}>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          className="pines-combobox__button"
          onClick={() => setOpen(!open)}
        >
          <span className="pines-combobox__value">{selectedLabel ?? placeholder}</span>
          <span className="pines-combobox__chevrons">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M10 3a.75.75 0 01.55.24l3.25 3.5a.75.75 0 11-1.1 1.02L10 4.852 7.3 7.76a.75.75 0 01-1.1-1.02l3.25-3.5A.75.75 0 0110 3zm-3.76 9.2a.75.75 0 011.06.04l2.7 2.908 2.7-2.908a.75.75 0 111.1 1.02l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 01.04-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </button>
        <ul role="listbox" className="pines-combobox__list" hidden={!open}>
          {children}
        </ul>
      </div>
    </ComboboxContext.Provider>
  );
}

export interface ComboboxItemProps extends HTMLAttributes<HTMLLIElement> {
  value: string;
  disabled?: boolean;
  children: string;
}

export function ComboboxItem({ value, disabled, className, children, ...rest }: ComboboxItemProps) {
  const ctx = useContext(ComboboxContext);
  if (!ctx) throw new Error('ComboboxItem must be used inside <Combobox>');
  const { selected, pick, registerLabel } = ctx;

  useEffect(() => registerLabel(value, children), [value, children, registerLabel]);

  return (
    <li
      role="option"
      aria-selected={selected === value}
      data-disabled={disabled || undefined}
      className={cx('pines-combobox__item', disabled && 'pines-combobox__item--disabled', className)}
      onClick={() => !disabled && pick(value)}
      {...rest}
    >
      {selected === value && (
        <svg
          className="pines-combobox__check"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
      <span className="pines-combobox__item-label">{children}</span>
    </li>
  );
}
