import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import { useBodyScrollLock } from '../internal/useBodyScrollLock';
import { useClickAway } from '../internal/useClickAway';
import './PinesUIContextMenu.scss';

/** Builds the inline CSS-variable style for custom hover colors. */
function hoverVars(hoverBgColor?: string, hoverTextColor?: string) {
  return {
    ...(hoverBgColor ? { ['--pines-context-menu-hover-bg' as string]: hoverBgColor } : null),
    ...(hoverTextColor ? { ['--pines-context-menu-hover-text' as string]: hoverTextColor } : null),
  };
}

interface ContextMenuContextValue {
  close: () => void;
}

const ContextMenuContext = createContext<ContextMenuContextValue | null>(null);

// Published after the menu is positioned so submenus can run the official
// calculateSubMenuPosition math (flip left / shift up when off screen).
interface SubmenuPositionContextValue {
  clickX: number;
  menuWidth: number;
  tick: number;
}

const SubmenuPositionContext = createContext<SubmenuPositionContextValue | null>(null);

// ---------------------------------------------------------------------------
// Per-level alignment: when any item on a menu level has a left adornment
// (check, radio dot, or icon), every item on that level insets its text so
// all labels start at the same x; levels without adornments stay flush.

interface LevelContextValue {
  hasAdornment: boolean;
  registerAdornment: (id: string, has: boolean) => void;
  unregisterAdornment: (id: string) => void;
}

const LevelContext = createContext<LevelContextValue | null>(null);

function LevelProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<ReadonlySet<string>>(new Set());

  const value = useMemo<LevelContextValue>(
    () => ({
      hasAdornment: ids.size > 0,
      registerAdornment: (id, has) =>
        setIds((cur) => {
          if (cur.has(id) === has) return cur;
          const next = new Set(cur);
          if (has) next.add(id);
          else next.delete(id);
          return next;
        }),
      unregisterAdornment: (id) =>
        setIds((cur) => {
          if (!cur.has(id)) return cur;
          const next = new Set(cur);
          next.delete(id);
          return next;
        }),
    }),
    [ids],
  );

  return <LevelContext.Provider value={value}>{children}</LevelContext.Provider>;
}

/** Items call this with whether they carry a left adornment. */
function useRegisterAdornment(has: boolean) {
  const id = useId();
  const level = useContext(LevelContext);
  useEffect(() => {
    level?.registerAdornment(id, has);
    return () => level?.unregisterAdornment(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, has]);
  return level?.hasAdornment ?? false;
}

/** Non-item rows (labels, submenu rows) just follow the level's inset. */
function useLevelInset() {
  return useContext(LevelContext)?.hasAdornment ?? false;
}

// ---------------------------------------------------------------------------

export type ContextMenuVariant = 'normal' | 'compact';

export interface ContextMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** The right-clickable area. */
  trigger: ReactNode;
  /** Controlled open state (the official contextMenuOpen; default false). */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 'compact' tightens the vertical spacing and the gutter inset. */
  variant?: ContextMenuVariant;
}

export function ContextMenu({
  trigger,
  open,
  defaultOpen = false,
  onOpenChange,
  variant = 'normal',
  className,
  children,
  ...rest
}: ContextMenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [positioned, setPositioned] = useState(false);
  const [submenuInfo, setSubmenuInfo] = useState<SubmenuPositionContextValue | null>(null);
  const click = useRef<{ x: number; y: number } | null>(null);
  const [tick, setTick] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  useClickAway(menuRef, isOpen, () => setOpen(false));

  // the official contextMenuToggle: open, then position once measurable
  const handleContextMenu = (event: React.MouseEvent) => {
    event.preventDefault();
    click.current = { x: event.clientX, y: event.clientY };
    setPositioned(false);
    setTick((t) => t + 1);
    setOpen(true);
  };

  // the official calculateContextMenuPosition: clamp to the viewport
  useLayoutEffect(() => {
    if (!isOpen || !menuRef.current) return;
    const menu = menuRef.current;
    const point = click.current ?? {
      x: rootRef.current?.getBoundingClientRect().left ?? 0,
      y: rootRef.current?.getBoundingClientRect().top ?? 0,
    };
    const top =
      window.innerHeight < point.y + menu.offsetHeight
        ? window.innerHeight - menu.offsetHeight
        : point.y;
    const left =
      window.innerWidth < point.x + menu.offsetWidth
        ? point.x - menu.offsetWidth
        : point.x;
    setPos({ left, top });
    setSubmenuInfo({ clickX: left, menuWidth: menu.offsetWidth, tick });
    setPositioned(true);
  }, [isOpen, tick]);

  // official x-init behavior: lock body scroll while open (scrollbar-width
  // compensated, so no layout shift) and close on resize
  useBodyScrollLock(isOpen);
  useEffect(() => {
    if (!isOpen) return;
    const onResize = () => setOpen(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <ContextMenuContext.Provider value={{ close: () => setOpen(false) }}>
      <div
        ref={rootRef}
        className={cx('pines-context-menu', className)}
        onContextMenu={handleContextMenu}
        {...rest}
      >
        {trigger}
        {isOpen && (
          <div
            ref={menuRef}
            role="menu"
            className={cx(
              'pines-context-menu__content',
              variant === 'compact' && 'pines-context-menu__content--compact',
            )}
            style={{
              left: pos?.left ?? 0,
              top: pos?.top ?? 0,
              visibility: positioned ? 'visible' : 'hidden',
            }}
          >
            <SubmenuPositionContext.Provider value={submenuInfo}>
              <LevelProvider>{children}</LevelProvider>
            </SubmenuPositionContext.Provider>
          </div>
        )}
      </div>
    </ContextMenuContext.Provider>
  );
}

export interface ContextMenuItemProps extends HTMLAttributes<HTMLDivElement> {
  shortcut?: ReactNode;
  disabled?: boolean;
  /** Checkbox-style item: shows a check (or dot) in the gutter when true. */
  checked?: boolean;
  /** Gutter indicator style when checked. */
  indicator?: 'check' | 'dot';
  /** Optional gutter icon (used when the item isn't checkable). */
  icon?: ReactNode;
  onSelect?: () => void;
  /** Keep the menu open after selecting. */
  keepOpen?: boolean;
  /** Hover colors of this item; any CSS color. Defaults to the normal shade. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

export function ContextMenuItem({
  shortcut,
  disabled,
  checked,
  indicator = 'check',
  icon,
  onSelect,
  keepOpen,
  hoverBgColor,
  hoverTextColor,
  className,
  style,
  children,
  ...rest
}: ContextMenuItemProps) {
  const ctx = useContext(ContextMenuContext);
  // checkable items reserve gutter space even while unchecked, so toggling
  // doesn't shift the text
  const inset = useRegisterAdornment(checked !== undefined || icon != null);

  return (
    <div
      role={checked !== undefined ? 'menuitemcheckbox' : 'menuitem'}
      aria-checked={checked}
      data-disabled={disabled || undefined}
      className={cx(
        'pines-context-menu__item',
        inset && 'pines-context-menu__item--inset',
        disabled && 'pines-context-menu__item--disabled',
        className,
      )}
      style={{ ...hoverVars(hoverBgColor, hoverTextColor), ...style }}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        if (!keepOpen) ctx?.close();
      }}
      {...rest}
    >
      {checked ? (
        <span className="pines-context-menu__gutter">
          {indicator === 'dot' ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="pines-context-menu__dot">
              <circle cx="12" cy="12" r="10" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </span>
      ) : (
        icon && <span className="pines-context-menu__gutter">{icon}</span>
      )}
      <span>{children}</span>
      {shortcut && <span className="pines-context-menu__shortcut">{shortcut}</span>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Radio group

interface RadioGroupContextValue {
  value: string | null;
  pick: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface ContextMenuRadioGroupProps {
  /** Controlled selected value — bind this to your own React state. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
}

export function ContextMenuRadioGroup({
  value,
  defaultValue,
  onValueChange,
  children,
}: ContextMenuRadioGroupProps) {
  const [internal, setInternal] = useState<string | null>(defaultValue ?? null);
  const current = value !== undefined ? value : internal;

  const pick = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <RadioGroupContext.Provider value={{ value: current, pick }}>
      {children}
    </RadioGroupContext.Provider>
  );
}

export interface ContextMenuRadioItemProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
  onSelect?: () => void;
  /** Keep the menu open after selecting. */
  keepOpen?: boolean;
  /** Hover colors of this item; any CSS color. Defaults to the normal shade. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

export function ContextMenuRadioItem({
  value,
  disabled,
  onSelect,
  keepOpen,
  hoverBgColor,
  hoverTextColor,
  className,
  style,
  children,
  ...rest
}: ContextMenuRadioItemProps) {
  const menu = useContext(ContextMenuContext);
  const group = useContext(RadioGroupContext);
  if (!group) throw new Error('ContextMenuRadioItem must be used inside <ContextMenuRadioGroup>');
  const selected = group.value === value;
  const inset = useRegisterAdornment(true);

  return (
    <div
      role="menuitemradio"
      aria-checked={selected}
      data-disabled={disabled || undefined}
      className={cx(
        'pines-context-menu__item',
        inset && 'pines-context-menu__item--inset',
        disabled && 'pines-context-menu__item--disabled',
        className,
      )}
      style={{ ...hoverVars(hoverBgColor, hoverTextColor), ...style }}
      onClick={() => {
        if (disabled) return;
        group.pick(value);
        onSelect?.();
        if (!keepOpen) menu?.close();
      }}
      {...rest}
    >
      {selected && (
        <span className="pines-context-menu__gutter">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="pines-context-menu__dot">
            <circle cx="12" cy="12" r="10" />
          </svg>
        </span>
      )}
      <span>{children}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------

export function ContextMenuLabel({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const inset = useLevelInset();
  return (
    <div
      className={cx('pines-context-menu__label', inset && 'pines-context-menu__label--inset', className)}
      {...rest}
    />
  );
}

export function ContextMenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cx('pines-context-menu__separator', className)} {...rest} />;
}

// point-in-triangle test via sign checks, used by the safe-triangle logic
function pointInTriangle(
  p: { x: number; y: number },
  a: { x: number; y: number },
  b: { x: number; y: number },
  c: { x: number; y: number },
) {
  const sign = (p1: typeof p, p2: typeof p, p3: typeof p) =>
    (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
  const d1 = sign(p, a, b);
  const d2 = sign(p, b, c);
  const d3 = sign(p, c, a);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}

const SUBMENU_OPEN_DELAY = 100; // ms before a hovered row opens its submenu
const SUBMENU_STALL_TIMEOUT = 300; // ms the pointer may rest inside the triangle

export interface ContextMenuSubmenuProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  /** Hover colors of the submenu's own row; any CSS color. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

export function ContextMenuSubmenu({
  label,
  hoverBgColor,
  hoverTextColor,
  className,
  children,
  ...rest
}: ContextMenuSubmenuProps) {
  const inset = useLevelInset();
  const posInfo = useContext(SubmenuPositionContext);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const positionerRef = useRef<HTMLDivElement>(null);
  const [side, setSide] = useState<'right' | 'left'>('right');
  const [topShift, setTopShift] = useState<number | null>(null);
  const [subOpen, setSubOpen] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const cancelGrace = useRef<(() => void) | null>(null);

  const clearGrace = () => {
    cancelGrace.current?.();
    cancelGrace.current = null;
  };

  useEffect(
    () => () => {
      clearTimeout(openTimer.current);
      clearGrace();
    },
    [],
  );

  const handleEnter = () => {
    clearGrace();
    if (subOpen) return;
    clearTimeout(openTimer.current);
    openTimer.current = setTimeout(() => setSubOpen(true), SUBMENU_OPEN_DELAY);
  };

  // safe triangle: after leaving the wrapper, keep the submenu open while the
  // pointer travels inside the triangle (exit point -> panel's near corners)
  const handleLeave = (event: React.MouseEvent) => {
    clearTimeout(openTimer.current);
    if (!subOpen) return;
    const panel = positionerRef.current;
    if (!panel) return setSubOpen(false);

    const rect = panel.getBoundingClientRect();
    const nearX = side === 'right' ? rect.left : rect.right;
    // nudge the apex away from the panel so the triangle has some width even
    // when the pointer exits right at the row's edge
    const apex = {
      x: event.clientX + (side === 'right' ? -5 : 5),
      y: event.clientY,
    };
    const cornerTop = { x: nearX, y: rect.top - 5 };
    const cornerBottom = { x: nearX, y: rect.bottom + 5 };

    let lastMove = Date.now();

    const close = () => {
      clearGrace();
      setSubOpen(false);
    };

    const onMove = (ev: PointerEvent) => {
      const target = ev.target as Node;
      // back over the row or onto the panel: grace fulfilled, stay open
      if (wrapperRef.current?.contains(target)) {
        clearGrace();
        return;
      }
      if (!pointInTriangle({ x: ev.clientX, y: ev.clientY }, apex, cornerTop, cornerBottom)) {
        close();
        return;
      }
      lastMove = Date.now();
    };

    // resting inside the triangle without reaching the panel also closes it
    const stallTimer = setInterval(() => {
      if (Date.now() - lastMove > SUBMENU_STALL_TIMEOUT) close();
    }, 100);

    document.addEventListener('pointermove', onMove);
    cancelGrace.current = () => {
      document.removeEventListener('pointermove', onMove);
      clearInterval(stallTimer);
      cancelGrace.current = null;
    };
  };

  // the official calculateSubMenuPosition: flip to the left edge when the
  // submenu would run off the right of the screen, and shift it up when it
  // would run off the bottom
  useLayoutEffect(() => {
    const positioner = positionerRef.current;
    if (!posInfo || !positioner) return;
    setSide(
      window.innerWidth < posInfo.clickX + posInfo.menuWidth + positioner.offsetWidth
        ? 'left'
        : 'right',
    );
    const row = positioner.previousElementSibling as HTMLElement | null;
    if (row && window.innerHeight < row.getBoundingClientRect().top + positioner.offsetHeight) {
      setTopShift(
        window.innerHeight - row.getBoundingClientRect().top - positioner.offsetHeight,
      );
    } else {
      setTopShift(null);
    }
  }, [posInfo]);

  return (
    <div
      ref={wrapperRef}
      className={cx(
        'pines-context-menu__submenu',
        subOpen && 'pines-context-menu__submenu--open',
        className,
      )}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      {...rest}
    >
      <div
        className={cx('pines-context-menu__item', inset && 'pines-context-menu__item--inset')}
        style={hoverVars(hoverBgColor, hoverTextColor)}
      >
        <span>{label}</span>
        <svg
          className="pines-context-menu__submenu-chevron"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </div>
      <div
        ref={positionerRef}
        className={cx(
          'pines-context-menu__submenu-positioner',
          side === 'left' && 'pines-context-menu__submenu-positioner--left',
        )}
        style={topShift !== null ? { top: topShift } : undefined}
      >
        <div className="pines-context-menu__submenu-content">
          {/* a submenu is its own alignment level */}
          <LevelProvider>{children}</LevelProvider>
        </div>
      </div>
    </div>
  );
}
