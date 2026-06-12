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
import './PinesUICombobox.scss';

interface ComboboxItemData {
  value: string;
  label: string;
  disabled?: boolean;
}

interface ComboboxContextValue {
  selected: string | null;
  active: string | null;
  setActive: (value: string) => void;
  pick: (value: string) => void;
  register: (item: ComboboxItemData) => () => void;
  isVisible: (value: string) => boolean;
}

const ComboboxContext = createContext<ComboboxContextValue | null>(null);

export interface ComboboxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Controlled selected value. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Trigger button text before a selection. */
  placeholder?: string;
  /** Placeholder of the search input inside the panel. */
  searchPlaceholder?: string;
  /** Message shown when the search matches nothing. */
  emptyMessage?: string;
}

/**
 * A searchable combobox, as on the official Pines demo: the trigger opens a
 * panel with a search input that filters the items.
 */
export function Combobox({
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Select Item',
  searchPlaceholder = 'Search items...',
  emptyMessage = 'No items found.',
  className,
  children,
  ...rest
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [internal, setInternal] = useState<string | null>(defaultValue ?? null);
  const [active, setActive] = useState<string | null>(null);
  const [items, setItems] = useState<ComboboxItemData[]>([]);
  const order = useRef(new Map<string, number>());
  const counter = useRef(0);
  // labels persist here even while the panel (and thus the items) is unmounted,
  // so the trigger can keep showing the selected label
  const labels = useRef(new Map<string, string>());
  const [, setLabelsVersion] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = value !== undefined ? value : internal;
  const selectedLabel = selected != null ? labels.current.get(selected) ?? selected : null;

  useClickAway(rootRef, open, () => setOpen(false));

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items
      .filter((i) => !term || i.label.toLowerCase().includes(term))
      .sort((a, b) => (order.current.get(a.value) ?? 0) - (order.current.get(b.value) ?? 0));
  }, [items, search]);

  const enabled = visible.filter((i) => !i.disabled);

  // focus the search and highlight the selected (or first) match on open;
  // reset the search on close
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      setActive(
        enabled.some((i) => i.value === selected) ? selected : enabled[0]?.value ?? null,
      );
    } else {
      setSearch('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // keep the highlight on a visible item while filtering
  useEffect(() => {
    if (!open) return;
    if (!enabled.some((i) => i.value === active)) setActive(enabled[0]?.value ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, items.length]);

  const pick = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    setOpen(false);
  };

  const register = useMemo(
    () => (item: ComboboxItemData) => {
      if (!order.current.has(item.value)) order.current.set(item.value, counter.current++);
      if (labels.current.get(item.value) !== item.label) {
        labels.current.set(item.value, item.label);
        setLabelsVersion((v) => v + 1);
      }
      setItems((cur) => [...cur.filter((i) => i.value !== item.value), item]);
      return () => setItems((cur) => cur.filter((i) => i.value !== item.value));
    },
    [],
  );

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
      move(event.key === 'ArrowDown' ? 1 : -1);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (active) pick(active);
    }
  };

  return (
    <ComboboxContext.Provider
      value={{
        selected,
        active,
        setActive,
        pick,
        register,
        isVisible: (v) => visible.some((i) => i.value === v),
      }}
    >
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
        {open && (
          <div className="pines-combobox__panel" onKeyDown={handleKeyDown}>
            <div className="pines-combobox__search">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" x2="16.65" y1="21" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                className="pines-combobox__input"
                placeholder={searchPlaceholder}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <ul ref={listRef} role="listbox" className="pines-combobox__list">
              {children}
              {visible.length === 0 && (
                <li className="pines-combobox__empty">{emptyMessage}</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </ComboboxContext.Provider>
  );
}

export interface ComboboxItemProps extends HTMLAttributes<HTMLLIElement> {
  value: string;
  disabled?: boolean;
  /** Item label; must be a plain string so search filtering can match it. */
  children: string;
}

export function ComboboxItem({ value, disabled, className, children, ...rest }: ComboboxItemProps) {
  const ctx = useContext(ComboboxContext);
  if (!ctx) throw new Error('ComboboxItem must be used inside <Combobox>');
  const { selected, active, setActive, pick, register, isVisible } = ctx;

  useEffect(
    () => register({ value, label: children, disabled }),
    [value, children, disabled, register],
  );

  if (!isVisible(value)) return null;

  return (
    <li
      role="option"
      aria-selected={selected === value}
      data-value={value}
      data-disabled={disabled || undefined}
      className={cx(
        'pines-combobox__item',
        active === value && 'pines-combobox__item--active',
        disabled && 'pines-combobox__item--disabled',
        className,
      )}
      onClick={() => !disabled && pick(value)}
      onMouseMove={() => !disabled && setActive(value)}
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
