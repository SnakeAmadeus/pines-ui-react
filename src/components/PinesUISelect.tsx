import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
} from 'react';
import { cx } from '../internal/cx';
import { useClickAway } from '../internal/useClickAway';
import './PinesUISelect.scss';

interface SelectItemData {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectContextValue {
  selected: string | null;
  active: string | null;
  setActive: (value: string) => void;
  pick: (value: string) => void;
  register: (item: SelectItemData) => () => void;
}

const SelectContext = createContext<SelectContextValue | null>(null);

export interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Controlled selected value. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export function Select({
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Select Item',
  className,
  children,
  ...rest
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState<string | null>(defaultValue ?? null);
  const [active, setActive] = useState<string | null>(null);
  const [items, setItems] = useState<SelectItemData[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ value: '', timer: 0 as unknown as ReturnType<typeof setTimeout> });

  const selected = value !== undefined ? value : internal;
  const selectedItem = items.find((i) => i.value === selected) ?? null;

  useClickAway(rootRef, open, () => setOpen(false));

  const pick = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const register = useMemo(
    () => (item: SelectItemData) => {
      setItems((cur) => [...cur.filter((i) => i.value !== item.value), item]);
      return () => setItems((cur) => cur.filter((i) => i.value !== item.value));
    },
    [],
  );

  // when the list opens, highlight the selected (or first) item and scroll to it
  useEffect(() => {
    if (!open) return;
    const start = selected ?? items[0]?.value ?? null;
    setActive(start);
    const t = setTimeout(() => {
      if (!start || !listRef.current) return;
      const el = listRef.current.querySelector<HTMLElement>(`[data-value="${CSS.escape(start)}"]`);
      el?.scrollIntoView({ block: 'nearest' });
    }, 10);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const enabled = items.filter((i) => !i.disabled);

  const move = (dir: 1 | -1) => {
    const index = enabled.findIndex((i) => i.value === active);
    const next = enabled[index + dir];
    if (next) {
      setActive(next.value);
      listRef.current
        ?.querySelector<HTMLElement>(`[data-value="${CSS.escape(next.value)}"]`)
        ?.scrollIntoView({ block: 'nearest' });
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) setOpen(true);
      else move(event.key === 'ArrowDown' ? 1 : -1);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (open && active) pick(active);
      else setOpen(true);
      return;
    }
    if (/^[a-zA-Z]$/.test(event.key)) {
      // typeahead: best (earliest) substring match across item labels
      clearTimeout(typeahead.current.timer);
      typeahead.current.value += event.key.toLowerCase();
      typeahead.current.timer = setTimeout(() => (typeahead.current.value = ''), 1000);
      let best: SelectItemData | null = null;
      let bestIndex = -1;
      for (const item of enabled) {
        const idx = item.label.toLowerCase().indexOf(typeahead.current.value);
        if (idx > -1 && (bestIndex === -1 || idx < bestIndex)) {
          best = item;
          bestIndex = idx;
        }
      }
      if (best) {
        if (open) {
          setActive(best.value);
          listRef.current
            ?.querySelector<HTMLElement>(`[data-value="${CSS.escape(best.value)}"]`)
            ?.scrollIntoView({ block: 'nearest' });
        } else {
          pick(best.value);
        }
      }
    }
  };

  return (
    <SelectContext.Provider value={{ selected, active, setActive, pick, register }}>
      <div
        ref={rootRef}
        className={cx('pines-select', className)}
        onKeyDown={handleKeyDown}
        {...rest}
      >
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          className={cx('pines-select__button', !open && 'pines-select__button--ringable')}
          onClick={() => setOpen(!open)}
        >
          <span className="pines-select__value">{selectedItem ? selectedItem.label : placeholder}</span>
          <span className="pines-select__chevrons">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M10 3a.75.75 0 01.55.24l3.25 3.5a.75.75 0 11-1.1 1.02L10 4.852 7.3 7.76a.75.75 0 01-1.1-1.02l3.25-3.5A.75.75 0 0110 3zm-3.76 9.2a.75.75 0 011.06.04l2.7 2.908 2.7-2.908a.75.75 0 111.1 1.02l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 01.04-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </button>
        {open && (
          <ul ref={listRef} role="listbox" className="pines-select__list">
            {children}
          </ul>
        )}
      </div>
    </SelectContext.Provider>
  );
}

export interface SelectItemProps extends HTMLAttributes<HTMLLIElement> {
  value: string;
  disabled?: boolean;
  /** Item label; should be plain text for typeahead to work. */
  children: string;
}

export function SelectItem({ value, disabled, className, children, ...rest }: SelectItemProps) {
  const ctx = useContext(SelectContext);
  if (!ctx) throw new Error('SelectItem must be used inside <Select>');
  const { selected, active, setActive, pick, register } = ctx;

  useEffect(() => register({ value, label: children, disabled }), [value, children, disabled, register]);

  return (
    <li
      role="option"
      aria-selected={selected === value}
      data-value={value}
      data-disabled={disabled || undefined}
      className={cx(
        'pines-select__item',
        active === value && 'pines-select__item--active',
        disabled && 'pines-select__item--disabled',
        className,
      )}
      onClick={() => !disabled && pick(value)}
      onMouseMove={() => !disabled && setActive(value)}
      {...rest}
    >
      {selected === value && (
        <svg
          className="pines-select__check"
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
      <span className="pines-select__item-label">{children}</span>
    </li>
  );
}
