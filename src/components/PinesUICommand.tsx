import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import './PinesUICommand.scss';

interface CommandItemData {
  value: string;
  title: string;
  /** Hidden until the user types something (original `default: false`). */
  searchOnly: boolean;
  order: number;
}

interface CommandContextValue {
  search: string;
  active: string | null;
  setActive: (value: string) => void;
  select: (value: string) => void;
  register: (item: Omit<CommandItemData, 'order'>) => () => void;
  isVisible: (value: string) => boolean;
}

const CommandContext = createContext<CommandContextValue | null>(null);

function useCommandContext(component: string) {
  const ctx = useContext(CommandContext);
  if (!ctx) throw new Error(`${component} must be used inside <Command>`);
  return ctx;
}

function itemMatches(item: CommandItemData, search: string) {
  if (!search) return !item.searchOnly;
  return item.title.toLowerCase().startsWith(search.replace(/\*/g, '').toLowerCase());
}

export interface CommandProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  placeholder?: string;
  /** Called with the item's value when one is picked (click or Enter). */
  onSelect?: (value: string) => void;
}

/**
 * A searchable command palette that filters grouped items as you type.
 *
 * @example
 * ```tsx
 * <Command placeholder="Type a command or search..." onSelect={(value) => …}>
 *   <CommandGroup heading="Suggestions">
 *     <CommandItem value="calendar" icon={<CalendarIcon />}>Calendar</CommandItem>
 *     <CommandItem value="emoji">Search Emoji</CommandItem>
 *   </CommandGroup>
 *   <CommandGroup heading="Settings">
 *     <CommandItem value="profile" shortcut="⌘P">Profile</CommandItem>
 *     <CommandItem value="keyboard" shortcut="⌘K" searchOnly>Keyboard Settings</CommandItem>
 *   </CommandGroup>
 * </Command>
 * ```
 */
export function Command({
  placeholder = 'Type a command or search...',
  onSelect,
  className,
  children,
  ...rest
}: CommandProps) {
  const [search, setSearch] = useState('');
  const [active, setActive] = useState<string | null>(null);
  const [items, setItems] = useState<CommandItemData[]>([]);
  const counter = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);

  const register = useMemo(
    () => (item: Omit<CommandItemData, 'order'>) => {
      const entry = { ...item, order: counter.current++ };
      setItems((cur) => [...cur.filter((i) => i.value !== entry.value), entry]);
      return () => setItems((cur) => cur.filter((i) => i.value !== entry.value));
    },
    [],
  );

  const visible = useMemo(
    () => items.filter((i) => itemMatches(i, search)).sort((a, b) => a.order - b.order),
    [items, search],
  );

  // first visible item becomes active whenever the result set changes
  useEffect(() => {
    setActive(visible[0]?.value ?? null);
  }, [search, items.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (dir: 1 | -1) => {
    const index = visible.findIndex((i) => i.value === active);
    const next = visible[index + dir];
    if (next) {
      setActive(next.value);
      listRef.current
        ?.querySelector<HTMLElement>(`[data-value="${CSS.escape(next.value)}"]`)
        ?.scrollIntoView({ block: 'nearest' });
    }
  };

  return (
    <CommandContext.Provider
      value={{
        search,
        active,
        setActive,
        select: (value) => onSelect?.(value),
        register,
        isVisible: (value) => visible.some((i) => i.value === value),
      }}
    >
      <div
        className={cx('pines-command', className)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            move(1);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            move(-1);
          } else if (e.key === 'Enter' && active) {
            e.preventDefault();
            onSelect?.(active);
          }
        }}
        {...rest}
      >
        <div className="pines-command__search">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" x2="16.65" y1="21" y2="16.65" />
          </svg>
          <input
            type="text"
            className="pines-command__input"
            placeholder={placeholder}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div ref={listRef} className="pines-command__list">
          {children}
        </div>
      </div>
    </CommandContext.Provider>
  );
}

export interface CommandGroupProps extends HTMLAttributes<HTMLDivElement> {
  heading?: ReactNode;
}

interface GroupContextValue {
  reportVisibility: (value: string, visible: boolean) => void;
}

const GroupContext = createContext<GroupContextValue | null>(null);

/**
 * A titled group of items within a `Command` palette.
 */
export function CommandGroup({ heading, className, children, ...rest }: CommandGroupProps) {
  const [visibleValues, setVisibleValues] = useState<Set<string>>(new Set());

  const group = useMemo<GroupContextValue>(
    () => ({
      reportVisibility: (value, visible) =>
        setVisibleValues((cur) => {
          if (cur.has(value) === visible) return cur;
          const next = new Set(cur);
          if (visible) next.add(value);
          else next.delete(value);
          return next;
        }),
    }),
    [],
  );

  return (
    <GroupContext.Provider value={group}>
      <div
        className={cx('pines-command__group', className)}
        hidden={visibleValues.size === 0}
        {...rest}
      >
        {heading && <div className="pines-command__heading">{heading}</div>}
        {children}
      </div>
    </GroupContext.Provider>
  );
}

export interface CommandItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  value: string;
  icon?: ReactNode;
  /** Trailing keyboard shortcut hint. */
  shortcut?: ReactNode;
  /** Only show this item when it matches a search (original `default: false`). */
  searchOnly?: boolean;
  /** Item label; must be a plain string so filtering can match it. */
  children: string;
}

/**
 * A selectable row within a `Command` palette.
 */
export function CommandItem({
  value,
  icon,
  shortcut,
  searchOnly = false,
  className,
  children,
  ...rest
}: CommandItemProps) {
  const ctx = useCommandContext('CommandItem');
  const group = useContext(GroupContext);
  const visible = ctx.isVisible(value);

  useEffect(
    () => ctx.register({ value, title: children, searchOnly }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [value, children, searchOnly],
  );

  useEffect(() => {
    group?.reportVisibility(value, visible);
    return () => group?.reportVisibility(value, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, visible]);

  if (!visible) return null;

  return (
    <div className="pines-command__item-wrap">
      <div
        data-value={value}
        className={cx(
          'pines-command__item',
          ctx.active === value && 'pines-command__item--active',
          className,
        )}
        onClick={() => ctx.select(value)}
        onMouseMove={() => ctx.setActive(value)}
        {...rest}
      >
        {icon && <span className="pines-command__icon">{icon}</span>}
        <span>{children}</span>
        {shortcut && <span className="pines-command__shortcut">{shortcut}</span>}
      </div>
    </div>
  );
}
