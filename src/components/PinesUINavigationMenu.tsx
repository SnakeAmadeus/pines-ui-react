import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import './PinesUINavigationMenu.scss';

interface NavigationMenuContextValue {
  open: boolean;
  activeMenu: string | null;
  enter: (id: string, trigger: HTMLElement) => void;
  leave: () => void;
  cancelLeave: () => void;
  close: () => void;
  dropdownEl: HTMLDivElement | null;
}

const NavigationMenuContext = createContext<NavigationMenuContextValue | null>(null);

function useNavigationMenuContext(component: string) {
  const ctx = useContext(NavigationMenuContext);
  if (!ctx) throw new Error(`${component} must be used inside <NavigationMenu>`);
  return ctx;
}

export interface NavigationMenuProps extends HTMLAttributes<HTMLElement> {
  /** Controlled open state (the official navigationMenuOpen). */
  navigationMenuOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Controlled currently-opened menu (the official navigationMenu, e.g. 'getting-started'). */
  navigationMenu?: string | null;
  onMenuChange?: (menu: string | null) => void;
  /** ms before the menu closes after the pointer leaves (the official navigationMenuCloseDelay). */
  navigationMenuCloseDelay?: number;
}

/**
 * A site navigation bar whose items reveal rich dropdown panels on hover.
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false);
 * const [menu, setMenu] = useState<string | null>(null);
 *
 * <NavigationMenu
 *   navigationMenuOpen={open} onOpenChange={setOpen}
 *   navigationMenu={menu} onMenuChange={setMenu}
 *   navigationMenuCloseDelay={200}
 * >
 *   <NavigationMenuItem label="Getting started" value="getting-started">
 *     <div style={{ display: 'flex', padding: '1.5rem' }}>
 *       <NavigationMenuContentLink href="/docs" title="Introduction" description="Re-usable components." />
 *     </div>
 *   </NavigationMenuItem>
 *   <NavigationMenuItem label="Learn More" value="learn-more">…</NavigationMenuItem>
 *   <NavigationMenuLink href="/docs">Documentation</NavigationMenuLink>
 * </NavigationMenu>
 * ```
 */
export function NavigationMenu({
  navigationMenuOpen,
  onOpenChange,
  navigationMenu,
  onMenuChange,
  navigationMenuCloseDelay = 200,
  className,
  children,
  ...rest
}: NavigationMenuProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [internalMenu, setInternalMenu] = useState<string | null>(null);
  const open = navigationMenuOpen ?? internalOpen;
  const activeMenu = navigationMenu !== undefined ? navigationMenu : internalMenu;
  const [dropdownEl, setDropdownEl] = useState<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  // the official navigationMenuCloseTimeout — managed internally
  const closeTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const setOpen = (next: boolean) => {
    if (navigationMenuOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const setMenu = (next: string | null) => {
    if (navigationMenu === undefined) setInternalMenu(next);
    onMenuChange?.(next);
  };

  // the official navigationMenuClose
  const close = () => {
    setOpen(false);
    setMenu(null);
  };

  // the official navigationMenuReposition: center the shared dropdown under
  // the hovered trigger
  const enter = (id: string, trigger: HTMLElement) => {
    clearTimeout(closeTimeout.current);
    setOpen(true);
    setMenu(id);
    if (dropdownRef.current) {
      dropdownRef.current.style.left = `${trigger.offsetLeft}px`;
      dropdownRef.current.style.marginLeft = `${trigger.offsetWidth / 2}px`;
    }
  };

  // the official navigationMenuLeave
  const leave = () => {
    clearTimeout(closeTimeout.current);
    closeTimeout.current = setTimeout(close, navigationMenuCloseDelay);
  };

  // the official navigationMenuClearCloseTimeout
  const cancelLeave = () => clearTimeout(closeTimeout.current);

  // keep the latest handlers reachable from the native listeners below
  const handlers = useRef({ leave, cancelLeave });
  handlers.current = { leave, cancelLeave };

  // The panel content is portaled into the dropdown, so React synthetic
  // events from it bubble through the React tree (the trigger item), not the
  // dropdown element — native DOM listeners are required for hovering the
  // panel to cancel the close timer.
  useEffect(() => {
    const el = dropdownRef.current;
    if (!el) return;
    const over = () => handlers.current.cancelLeave();
    const out = () => handlers.current.leave();
    el.addEventListener('mouseover', over);
    el.addEventListener('mouseleave', out);
    return () => {
      el.removeEventListener('mouseover', over);
      el.removeEventListener('mouseleave', out);
    };
  }, [dropdownEl]);

  useEffect(() => () => clearTimeout(closeTimeout.current), []);

  return (
    <NavigationMenuContext.Provider
      value={{ open, activeMenu, enter, leave, cancelLeave, close, dropdownEl }}
    >
      <nav className={cx('pines-nav-menu', className)} {...rest}>
        <div className="pines-nav-menu__bar">
          <ul className="pines-nav-menu__list">{children}</ul>
        </div>
        <div
          ref={(el) => {
            dropdownRef.current = el;
            setDropdownEl(el);
          }}
          className={cx('pines-nav-menu__dropdown', open && 'pines-nav-menu__dropdown--open')}
        >
          <div className="pines-nav-menu__panel" />
        </div>
      </nav>
    </NavigationMenuContext.Provider>
  );
}

export interface NavigationMenuItemProps extends HTMLAttributes<HTMLLIElement> {
  /** Label of the hover trigger. */
  label: ReactNode;
  /** Stable menu id reported as navigationMenu (e.g. 'getting-started'). */
  value?: string;
  /** Panel content shown in the shared dropdown. */
  children: ReactNode;
}

/**
 * A top-level entry in a `NavigationMenu`, optionally opening a content panel.
 */
export function NavigationMenuItem({
  label,
  value,
  className,
  children,
  ...rest
}: NavigationMenuItemProps) {
  const ctx = useNavigationMenuContext('NavigationMenuItem');
  const autoId = useId();
  const id = value ?? autoId;
  const active = ctx.open && ctx.activeMenu === id;
  const panel = ctx.dropdownEl?.querySelector('.pines-nav-menu__panel');

  return (
    <li className={className} {...rest}>
      <button
        type="button"
        className={cx('pines-nav-menu__trigger', active && 'pines-nav-menu__trigger--active')}
        onMouseOver={(e) => ctx.enter(id, e.currentTarget)}
        onMouseLeave={ctx.leave}
      >
        <span>{label}</span>
        <svg
          className={cx('pines-nav-menu__chevron', active && 'pines-nav-menu__chevron--open')}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {active && panel && createPortal(children, panel)}
    </li>
  );
}

/**
 * A plain navigation link in a `NavigationMenu` (no dropdown).
 */
export function NavigationMenuLink({
  className,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <li>
      <a className={cx('pines-nav-menu__link', className)} {...rest} />
    </li>
  );
}

export interface NavigationMenuContentLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  /** Bold first line. */
  title: ReactNode;
  /** Muted description below the title. */
  description?: ReactNode;
}

/** A styled link block for use inside a NavigationMenuItem panel. */
export function NavigationMenuContentLink({
  title,
  description,
  className,
  onClick,
  ...rest
}: NavigationMenuContentLinkProps) {
  const ctx = useContext(NavigationMenuContext);
  return (
    <a
      className={cx('pines-nav-menu__content-link', className)}
      onClick={(e) => {
        ctx?.close();
        onClick?.(e);
      }}
      {...rest}
    >
      <span className="pines-nav-menu__content-title">{title}</span>
      {description && <span className="pines-nav-menu__content-description">{description}</span>}
    </a>
  );
}
