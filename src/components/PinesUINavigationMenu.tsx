import {
  createContext,
  useContext,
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
  /** Delay in ms before the menu closes after the pointer leaves. */
  closeDelay?: number;
}

export function NavigationMenu({ closeDelay = 200, className, children, ...rest }: NavigationMenuProps) {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [dropdownEl, setDropdownEl] = useState<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const close = () => {
    setOpen(false);
    setActiveMenu(null);
  };

  const enter = (id: string, trigger: HTMLElement) => {
    clearTimeout(closeTimer.current);
    setOpen(true);
    setActiveMenu(id);
    // center the shared dropdown under the hovered trigger
    if (dropdownRef.current) {
      dropdownRef.current.style.left = `${trigger.offsetLeft}px`;
      dropdownRef.current.style.marginLeft = `${trigger.offsetWidth / 2}px`;
    }
  };

  const leave = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(close, closeDelay);
  };

  const cancelLeave = () => clearTimeout(closeTimer.current);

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
          onMouseOver={cancelLeave}
          onMouseLeave={leave}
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
  /** Panel content shown in the shared dropdown. */
  children: ReactNode;
}

export function NavigationMenuItem({ label, className, children, ...rest }: NavigationMenuItemProps) {
  const ctx = useNavigationMenuContext('NavigationMenuItem');
  const id = useId();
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
