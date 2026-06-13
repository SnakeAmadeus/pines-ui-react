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
  isVisible: (value: string) => boolean;
}

const SelectContext = createContext<SelectContextValue | null>(null);

export interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Controlled selected value. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** Adds a search input to the open list that filters the items. */
  searchable?: boolean;
  /** Placeholder of the search input (searchable only). */
  searchPlaceholder?: string;
  /** Message shown when the search matches nothing (searchable only). */
  emptyMessage?: string;
}

/**
 * A custom dropdown select, optionally searchable, with flip-up positioning.
 *
 * @example
 * ```tsx
 * <Select placeholder="Select Item" onValueChange={…}>
 *   <SelectItem value="milk">Milk</SelectItem>
 *   <SelectItem value="eggs" disabled>Eggs</SelectItem>
 * </Select>
 *
 * // searchable adds a filter input inside the open list
 * <Select searchable searchPlaceholder="Search items..." placeholder="Select Item">
 *   <SelectItem value="milk">Milk</SelectItem>
 *   <SelectItem value="eggs">Eggs</SelectItem>
 * </Select>
 * ```
 */
export function Select({
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Select Item',
  searchable = false,
  searchPlaceholder = 'Search items...',
  emptyMessage = 'No items found.',
  className,
  children,
  ...rest
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [internal, setInternal] = useState<string | null>(defaultValue ?? null);
  const [active, setActive] = useState<string | null>(null);
  const [items, setItems] = useState<SelectItemData[]>([]);
  // the official selectDropdownPosition: open above the trigger when there's
  // not enough room below
  const [position, setPosition] = useState<'bottom' | 'top'>('bottom');
  const order = useRef(new Map<string, number>());
  const counter = useRef(0);
  // labels persist while the list (and thus the items) is unmounted, so the
  // button keeps showing the selected label after the dropdown closes
  const labels = useRef(new Map<string, string>());
  const [, setLabelsVersion] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ value: '', timer: 0 as unknown as ReturnType<typeof setTimeout> });

  const selected = value !== undefined ? value : internal;
  const selectedLabel = selected != null ? labels.current.get(selected) ?? selected : null;

  useClickAway(rootRef, open, () => setOpen(false));

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items
      .filter((i) => !searchable || !term || i.label.toLowerCase().includes(term))
      .sort((a, b) => (order.current.get(a.value) ?? 0) - (order.current.get(b.value) ?? 0));
  }, [items, search, searchable]);

  const enabled = visible.filter((i) => !i.disabled);

  const pick = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const register = useMemo(
    () => (item: SelectItemData) => {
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

  const scrollToItem = (val: string | null) => {
    if (!val) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-value="${CSS.escape(val)}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  };

  // the official selectPositionUpdate: flip above the trigger when the list's
  // max-height wouldn't fit below it
  const positionUpdate = () => {
    const button = buttonRef.current;
    if (!button) return;
    const list = listRef.current;
    const maxHeight = list ? parseInt(window.getComputedStyle(list).maxHeight) || 224 : 224;
    const bottomPos = button.getBoundingClientRect().top + button.offsetHeight + maxHeight;
    setPosition(window.innerHeight < bottomPos ? 'top' : 'bottom');
  };

  // when the list opens, highlight the selected (or first) item, scroll to it,
  // and focus the search input when searchable; reset the search on close
  useEffect(() => {
    if (open) {
      const start = enabled.some((i) => i.value === selected)
        ? selected
        : enabled[0]?.value ?? null;
      setActive(start);
      positionUpdate();
      window.addEventListener('resize', positionUpdate);
      const t = setTimeout(() => {
        scrollToItem(start);
        if (searchable) searchRef.current?.focus();
      }, 10);
      return () => {
        clearTimeout(t);
        window.removeEventListener('resize', positionUpdate);
      };
    }
    setSearch('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // keep the highlight on a visible item while filtering
  useEffect(() => {
    if (!open || !searchable) return;
    if (!enabled.some((i) => i.value === active)) setActive(enabled[0]?.value ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, items.length]);

  const move = (dir: 1 | -1) => {
    const index = enabled.findIndex((i) => i.value === active);
    const next = enabled[index + dir];
    if (next) {
      setActive(next.value);
      scrollToItem(next.value);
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
    // typeahead applies only without a search box (typing goes there instead)
    if (!searchable && /^[a-zA-Z]$/.test(event.key)) {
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
          scrollToItem(best.value);
        } else {
          pick(best.value);
        }
      }
    }
  };

  return (
    <SelectContext.Provider
      value={{
        selected,
        active,
        setActive,
        pick,
        register,
        isVisible: (v) => visible.some((i) => i.value === v),
      }}
    >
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
          <span className="pines-select__value">{selectedLabel ?? placeholder}</span>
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
          <div className={cx('pines-select__panel', `pines-select__panel--${position}`)}>
            {searchable && (
              <div className="pines-select__search">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" x2="16.65" y1="21" y2="16.65" />
                </svg>
                <input
                  ref={searchRef}
                  type="text"
                  className="pines-select__search-input"
                  placeholder={searchPlaceholder}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            )}
            <ul ref={listRef} role="listbox" className="pines-select__list">
              {children}
              {searchable && visible.length === 0 && (
                <li className="pines-select__empty">{emptyMessage}</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </SelectContext.Provider>
  );
}

export interface SelectItemProps extends HTMLAttributes<HTMLLIElement> {
  value: string;
  disabled?: boolean;
  /** Item label; should be plain text for typeahead and search to work. */
  children: string;
}

/**
 * A single option within a `Select`.
 */
export function SelectItem({ value, disabled, className, children, ...rest }: SelectItemProps) {
  const ctx = useContext(SelectContext);
  if (!ctx) throw new Error('SelectItem must be used inside <Select>');
  const { selected, active, setActive, pick, register, isVisible } = ctx;

  useEffect(() => register({ value, label: children, disabled }), [value, children, disabled, register]);

  if (!isVisible(value)) return null;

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
