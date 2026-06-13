import {
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import {
  LevelProvider,
  hoverVars,
  useLevelInset,
  useRegisterAdornment,
} from '../internal/menuLevel';
import { useClickAway } from '../internal/useClickAway';
import { useSubmenuAim } from '../internal/useSubmenuAim';
import './PinesUIMenubar.scss';

const HOVER_VAR = '--pines-menubar-hover';

interface MenubarContextValue {
  open: boolean;
  activeMenu: string | null;
  openMenu: (id: string) => void;
  hoverMenu: (id: string) => void;
  close: () => void;
}

const MenubarContext = createContext<MenubarContextValue | null>(null);

function useMenubarContext(component: string) {
  const ctx = useContext(MenubarContext);
  if (!ctx) throw new Error(`${component} must be used inside <Menubar>`);
  return ctx;
}

export interface MenubarProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled open state (the official menuBarOpen). */
  menuBarOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Controlled currently-opened menu (the official menuBarMenu, e.g. 'file'). */
  menuBarMenu?: string | null;
  onMenuChange?: (menu: string | null) => void;
}

/**
 * An application-style horizontal menu bar (File / Edit / …) with dropdown menus.
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false);
 * const [menu, setMenu] = useState<string | null>(null);
 *
 * <Menubar menuBarOpen={open} onOpenChange={setOpen} menuBarMenu={menu} onMenuChange={setMenu}>
 *   <MenubarMenu label="File" value="file">
 *     <MenubarItem shortcut="⌘T" onSelect={…}>New Tab</MenubarItem>
 *     <MenubarItem disabled>New Incognito Window</MenubarItem>
 *     <MenubarSeparator />
 *     <MenubarSubmenu label="Share">
 *       <MenubarItem>Email link</MenubarItem>
 *     </MenubarSubmenu>
 *   </MenubarMenu>
 *   <MenubarMenu label="Profiles" value="profiles">
 *     <MenubarLabel>Switch profile</MenubarLabel>
 *     <MenubarRadioGroup value={profile} onValueChange={setProfile}>
 *       <MenubarRadioItem value="Taylor Otwell">Taylor Otwell</MenubarRadioItem>
 *     </MenubarRadioGroup>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 */
export function Menubar({
  menuBarOpen,
  onOpenChange,
  menuBarMenu,
  onMenuChange,
  className,
  children,
  ...rest
}: MenubarProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [internalMenu, setInternalMenu] = useState<string | null>(null);
  const open = menuBarOpen ?? internalOpen;
  const activeMenu = menuBarMenu !== undefined ? menuBarMenu : internalMenu;
  const rootRef = useRef<HTMLDivElement>(null);

  const setOpen = (next: boolean) => {
    if (menuBarOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const setMenu = (next: string | null) => {
    if (menuBarMenu === undefined) setInternalMenu(next);
    onMenuChange?.(next);
  };

  useClickAway(rootRef, open, () => setOpen(false));

  return (
    <MenubarContext.Provider
      value={{
        open,
        activeMenu,
        openMenu: (id) => {
          setOpen(true);
          setMenu(id);
        },
        // hovering switches menus, but only while the bar is already open
        hoverMenu: (id) => setMenu(id),
        close: () => setOpen(false),
      }}
    >
      <div ref={rootRef} className={cx('pines-menubar', className)} {...rest}>
        <div className="pines-menubar__bar">{children}</div>
      </div>
    </MenubarContext.Provider>
  );
}

export interface MenubarMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** Label of the top-level button (File, Edit, ...). */
  label: ReactNode;
  /** Stable menu id reported as menuBarMenu (e.g. 'file'); auto-generated when omitted. */
  value?: string;
}

/**
 * A single top-level menu (e.g. "File") within a `Menubar`.
 */
export function MenubarMenu({ label, value, className, children, ...rest }: MenubarMenuProps) {
  const ctx = useMenubarContext('MenubarMenu');
  const autoId = useId();
  const id = value ?? autoId;
  const active = ctx.open && ctx.activeMenu === id;

  return (
    <div className={cx('pines-menubar__menu', className)} {...rest}>
      <button
        type="button"
        className={cx('pines-menubar__trigger', active && 'pines-menubar__trigger--active')}
        onClick={() => ctx.openMenu(id)}
        onMouseOver={() => ctx.hoverMenu(id)}
      >
        {label}
      </button>
      {active && (
        <div className="pines-menubar__dropdown">
          <LevelProvider>{children}</LevelProvider>
        </div>
      )}
    </div>
  );
}

export interface MenubarItemProps extends HTMLAttributes<HTMLButtonElement> {
  shortcut?: ReactNode;
  disabled?: boolean;
  /** Checkbox-style item: shows a check (or dot) in the gutter when true. */
  checked?: boolean;
  /** Gutter indicator style when checked. */
  indicator?: 'check' | 'dot';
  onSelect?: () => void;
  /** Hover colors of this item; any CSS color. Defaults to the normal shade. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

/**
 * A clickable row in a `Menubar` menu, optionally with an icon or shortcut.
 */
export function MenubarItem({
  shortcut,
  disabled,
  checked,
  indicator = 'check',
  onSelect,
  hoverBgColor,
  hoverTextColor,
  className,
  style,
  children,
  ...rest
}: MenubarItemProps) {
  const ctx = useMenubarContext('MenubarItem');
  // checkable items reserve gutter space even while unchecked, so toggling
  // doesn't shift the text; siblings inset automatically
  const inset = useRegisterAdornment(checked !== undefined);

  return (
    <button
      type="button"
      role={checked !== undefined ? 'menuitemcheckbox' : 'menuitem'}
      aria-checked={checked}
      data-disabled={disabled || undefined}
      className={cx(
        'pines-menubar__item',
        inset && 'pines-menubar__item--inset',
        disabled && 'pines-menubar__item--disabled',
        className,
      )}
      style={{ ...hoverVars(HOVER_VAR, hoverBgColor, hoverTextColor), ...style }}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        ctx.close();
      }}
      {...rest}
    >
      {checked && (
        <span className="pines-menubar__check">
          {indicator === 'dot' ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="pines-menubar__dot">
              <circle cx="12" cy="12" r="10" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </span>
      )}
      <span>{children}</span>
      {shortcut && <span className="pines-menubar__shortcut">{shortcut}</span>}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Radio group

interface RadioGroupContextValue {
  value: string | null;
  pick: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface MenubarRadioGroupProps {
  /** Controlled selected value — bind this to your own React state. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
}

/**
 * A group of mutually-exclusive radio items in a `Menubar` menu.
 */
export function MenubarRadioGroup({
  value,
  defaultValue,
  onValueChange,
  children,
}: MenubarRadioGroupProps) {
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

export interface MenubarRadioItemProps extends HTMLAttributes<HTMLButtonElement> {
  value: string;
  disabled?: boolean;
  onSelect?: () => void;
  /** Hover colors of this item; any CSS color. Defaults to the normal shade. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

/**
 * A single selectable option within a `MenubarRadioGroup`.
 */
export function MenubarRadioItem({
  value,
  disabled,
  onSelect,
  hoverBgColor,
  hoverTextColor,
  className,
  style,
  children,
  ...rest
}: MenubarRadioItemProps) {
  const ctx = useMenubarContext('MenubarRadioItem');
  const group = useContext(RadioGroupContext);
  if (!group) throw new Error('MenubarRadioItem must be used inside <MenubarRadioGroup>');
  const selected = group.value === value;
  const inset = useRegisterAdornment(true);

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={selected}
      data-disabled={disabled || undefined}
      className={cx(
        'pines-menubar__item',
        inset && 'pines-menubar__item--inset',
        disabled && 'pines-menubar__item--disabled',
        className,
      )}
      style={{ ...hoverVars(HOVER_VAR, hoverBgColor, hoverTextColor), ...style }}
      onClick={() => {
        if (disabled) return;
        group.pick(value);
        onSelect?.();
        ctx.close();
      }}
      {...rest}
    >
      {selected && (
        <span className="pines-menubar__check">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="pines-menubar__dot">
            <circle cx="12" cy="12" r="10" />
          </svg>
        </span>
      )}
      <span>{children}</span>
    </button>
  );
}

// ---------------------------------------------------------------------------

/**
 * A non-interactive section heading within a `Menubar` menu.
 */
export function MenubarLabel({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-menubar__label', className)} {...rest} />;
}

/**
 * A thin divider between `Menubar` menu sections.
 */
export function MenubarSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cx('pines-menubar__separator', className)} {...rest} />;
}

export interface MenubarSubmenuProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  /** Hover colors of the submenu's own row; any CSS color. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

/**
 * A nested flyout menu within a `Menubar` menu.
 */
export function MenubarSubmenu({
  label,
  hoverBgColor,
  hoverTextColor,
  className,
  children,
  ...rest
}: MenubarSubmenuProps) {
  const inset = useLevelInset();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const positionerRef = useRef<HTMLDivElement>(null);
  // safe-triangle aiming: open delay + grace while traveling to the panel
  const { open: subOpen, handleEnter, handleLeave } = useSubmenuAim(
    wrapperRef,
    positionerRef,
    () => 'right',
  );

  return (
    <div
      ref={wrapperRef}
      className={cx(
        'pines-menubar__submenu',
        subOpen && 'pines-menubar__submenu--open',
        className,
      )}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      {...rest}
    >
      <div
        className={cx('pines-menubar__item', inset && 'pines-menubar__item--inset')}
        style={hoverVars(HOVER_VAR, hoverBgColor, hoverTextColor)}
      >
        <span>{label}</span>
        <svg
          className="pines-menubar__submenu-chevron"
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
      <div ref={positionerRef} className="pines-menubar__submenu-positioner">
        <div className="pines-menubar__submenu-content">
          {/* a submenu is its own alignment level */}
          <LevelProvider>{children}</LevelProvider>
        </div>
      </div>
    </div>
  );
}
