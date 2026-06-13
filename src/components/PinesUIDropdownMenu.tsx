import {
  createContext,
  useContext,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import {
  LevelProvider,
  hoverVars,
  useRegisterAdornment,
} from '../internal/menuLevel';
import { useClickAway } from '../internal/useClickAway';
import { useMountTransition } from '../internal/useMountTransition';
import { useSubmenuAim } from '../internal/useSubmenuAim';
import './PinesUIDropdownMenu.scss';

const HOVER_VAR = '--pines-dropdown-hover';

interface DropdownMenuContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(null);

function useDropdownMenuContext(component: string) {
  const ctx = useContext(DropdownMenuContext);
  if (!ctx) throw new Error(`${component} must be used inside <DropdownMenu>`);
  return ctx;
}

export interface DropdownMenuProps extends HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * A menu that opens from a trigger button, with items, submenus, and radio groups.
 *
 * @example
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger>
 *     <Button>Open Menu</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuContent>
 *     <DropdownMenuLabel>My Account</DropdownMenuLabel>
 *     <DropdownMenuSeparator />
 *     <DropdownMenuItem icon={<UserIcon />} shortcut="⇧⌘P" onSelect={…}>Profile</DropdownMenuItem>
 *     <DropdownMenuSubmenu label="Invite users" icon={<PlusIcon />}>
 *       <DropdownMenuItem>Email</DropdownMenuItem>
 *       <DropdownMenuItem>Message</DropdownMenuItem>
 *     </DropdownMenuSubmenu>
 *     <DropdownMenuItem disabled>API</DropdownMenuItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 * ```
 */
export function DropdownMenu({
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: DropdownMenuProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const isOpen = open ?? internal;
  const rootRef = useRef<HTMLDivElement>(null);

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  useClickAway(rootRef, isOpen, () => setOpen(false));

  return (
    <DropdownMenuContext.Provider value={{ open: isOpen, setOpen }}>
      <div ref={rootRef} className={cx('pines-dropdown', className)} {...rest}>
        {children}
      </div>
    </DropdownMenuContext.Provider>
  );
}

/**
 * The button that toggles its `DropdownMenu`.
 */
export function DropdownMenuTrigger({ children }: { children: ReactNode }) {
  const { open, setOpen } = useDropdownMenuContext('DropdownMenuTrigger');
  return (
    <span className="pines-dropdown__trigger" onClick={() => setOpen(!open)}>
      {children}
    </span>
  );
}

/**
 * The floating panel containing a `DropdownMenu`'s items.
 */
export function DropdownMenuContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { open } = useDropdownMenuContext('DropdownMenuContent');
  const { mounted, stage } = useMountTransition(open, 200);
  if (!mounted) return null;

  return (
    <div className={cx('pines-dropdown__positioner', `pines-dropdown__positioner--${stage}`)}>
      <div role="menu" className={cx('pines-dropdown__content', className)} {...rest}>
        <LevelProvider>{children}</LevelProvider>
      </div>
    </div>
  );
}

/**
 * A non-interactive section heading within a `DropdownMenu`.
 */
export function DropdownMenuLabel({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-dropdown__label', className)} {...rest} />;
}

/**
 * A thin divider between `DropdownMenu` sections.
 */
export function DropdownMenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cx('pines-dropdown__separator', className)} {...rest} />;
}

export interface DropdownMenuItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional leading icon, rendered inline before the text (original look). */
  icon?: ReactNode;
  /** Optional trailing keyboard shortcut hint. */
  shortcut?: ReactNode;
  disabled?: boolean;
  /** Checkbox-style item: shows a check (or dot) in the gutter when true. */
  checked?: boolean;
  /** Gutter indicator style when checked. */
  indicator?: 'check' | 'dot';
  /** Called when the item is picked; the menu closes afterwards. */
  onSelect?: () => void;
  /** Keep the menu open after selecting. */
  keepOpen?: boolean;
  /** Hover colors of this item; any CSS color. Defaults to the normal shade. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

/**
 * A clickable row in a `DropdownMenu`, optionally with an icon or shortcut.
 */
export function DropdownMenuItem({
  icon,
  shortcut,
  disabled,
  checked,
  indicator = 'check',
  onSelect,
  keepOpen,
  hoverBgColor,
  hoverTextColor,
  className,
  style,
  children,
  ...rest
}: DropdownMenuItemProps) {
  const { setOpen } = useDropdownMenuContext('DropdownMenuItem');
  // inline icons and gutter indicators both count as left adornments; items
  // without their own adornment inset so all texts align at the same x
  const hasOwnAdornment = checked !== undefined || icon != null;
  const levelHasAdornment = useRegisterAdornment(hasOwnAdornment);
  const showInlineIcon = checked === undefined && icon != null;

  return (
    <div
      role={checked !== undefined ? 'menuitemcheckbox' : 'menuitem'}
      aria-checked={checked}
      data-disabled={disabled || undefined}
      className={cx(
        'pines-dropdown__item',
        levelHasAdornment && !showInlineIcon && 'pines-dropdown__item--inset',
        disabled && 'pines-dropdown__item--disabled',
        className,
      )}
      style={{ ...hoverVars(HOVER_VAR, hoverBgColor, hoverTextColor), ...style }}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        if (!keepOpen) setOpen(false);
      }}
      {...rest}
    >
      {checked && (
        <span className="pines-dropdown__gutter">
          {indicator === 'dot' ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="pines-dropdown__dot">
              <circle cx="12" cy="12" r="10" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </span>
      )}
      {showInlineIcon && <span className="pines-dropdown__item-icon">{icon}</span>}
      <span>{children}</span>
      {shortcut && <span className="pines-dropdown__shortcut">{shortcut}</span>}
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

export interface DropdownMenuRadioGroupProps {
  /** Controlled selected value — bind this to your own React state. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
}

/**
 * A group of mutually-exclusive radio items in a `DropdownMenu`.
 */
export function DropdownMenuRadioGroup({
  value,
  defaultValue,
  onValueChange,
  children,
}: DropdownMenuRadioGroupProps) {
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

export interface DropdownMenuRadioItemProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
  onSelect?: () => void;
  /** Keep the menu open after selecting. */
  keepOpen?: boolean;
  /** Hover colors of this item; any CSS color. Defaults to the normal shade. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

/**
 * A single selectable option within a `DropdownMenuRadioGroup`.
 */
export function DropdownMenuRadioItem({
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
}: DropdownMenuRadioItemProps) {
  const { setOpen } = useDropdownMenuContext('DropdownMenuRadioItem');
  const group = useContext(RadioGroupContext);
  if (!group) throw new Error('DropdownMenuRadioItem must be used inside <DropdownMenuRadioGroup>');
  const selected = group.value === value;
  const inset = useRegisterAdornment(true);

  return (
    <div
      role="menuitemradio"
      aria-checked={selected}
      data-disabled={disabled || undefined}
      className={cx(
        'pines-dropdown__item',
        inset && 'pines-dropdown__item--inset',
        disabled && 'pines-dropdown__item--disabled',
        className,
      )}
      style={{ ...hoverVars(HOVER_VAR, hoverBgColor, hoverTextColor), ...style }}
      onClick={() => {
        if (disabled) return;
        group.pick(value);
        onSelect?.();
        if (!keepOpen) setOpen(false);
      }}
      {...rest}
    >
      {selected && (
        <span className="pines-dropdown__gutter">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="pines-dropdown__dot">
            <circle cx="12" cy="12" r="10" />
          </svg>
        </span>
      )}
      <span>{children}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------

export interface DropdownMenuSubmenuProps extends HTMLAttributes<HTMLDivElement> {
  /** Label of the parent item that reveals the submenu on hover. */
  label: ReactNode;
  icon?: ReactNode;
  /** Hover colors of the submenu's own row; any CSS color. */
  hoverBgColor?: string;
  hoverTextColor?: string;
}

/**
 * A nested flyout menu within a `DropdownMenu`.
 */
export function DropdownMenuSubmenu({
  label,
  icon,
  hoverBgColor,
  hoverTextColor,
  className,
  children,
  ...rest
}: DropdownMenuSubmenuProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const positionerRef = useRef<HTMLDivElement>(null);
  // counts as an adornment owner when it has an inline icon
  const levelHasAdornment = useRegisterAdornment(icon != null);
  // safe-triangle aiming: open delay + grace while traveling to the panel
  const { open: subOpen, handleEnter, handleLeave } = useSubmenuAim(
    wrapperRef,
    positionerRef,
    () => 'right',
  );

  return (
    <div
      ref={wrapperRef}
      className={cx('pines-dropdown__submenu', subOpen && 'pines-dropdown__submenu--open', className)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      {...rest}
    >
      <div
        className={cx(
          'pines-dropdown__item',
          levelHasAdornment && icon == null && 'pines-dropdown__item--inset',
        )}
        style={hoverVars(HOVER_VAR, hoverBgColor, hoverTextColor)}
      >
        {icon && <span className="pines-dropdown__item-icon">{icon}</span>}
        <span>{label}</span>
        <svg
          className="pines-dropdown__submenu-chevron"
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
      <div ref={positionerRef} className="pines-dropdown__submenu-positioner">
        <div className="pines-dropdown__submenu-content">
          {/* a submenu is its own alignment level */}
          <LevelProvider>{children}</LevelProvider>
        </div>
      </div>
    </div>
  );
}
