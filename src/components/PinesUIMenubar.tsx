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
import { useClickAway } from '../internal/useClickAway';
import './PinesUIMenubar.scss';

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

export function Menubar({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useClickAway(rootRef, open, () => setOpen(false));

  return (
    <MenubarContext.Provider
      value={{
        open,
        activeMenu,
        openMenu: (id) => {
          setOpen(true);
          setActiveMenu(id);
        },
        // hovering switches menus, but only while the bar is already open
        hoverMenu: (id) => setActiveMenu(id),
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
}

export function MenubarMenu({ label, className, children, ...rest }: MenubarMenuProps) {
  const ctx = useMenubarContext('MenubarMenu');
  const id = useId();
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
      {active && <div className="pines-menubar__dropdown">{children}</div>}
    </div>
  );
}

export interface MenubarItemProps extends HTMLAttributes<HTMLButtonElement> {
  shortcut?: ReactNode;
  disabled?: boolean;
  /** Shows a check mark (or dot) in the inset gutter. */
  checked?: boolean;
  /** Gutter indicator style when checked. */
  indicator?: 'check' | 'dot';
  /** Indents the label to align with checkable items. */
  inset?: boolean;
  onSelect?: () => void;
}

export function MenubarItem({
  shortcut,
  disabled,
  checked,
  indicator = 'check',
  inset,
  onSelect,
  className,
  children,
  ...rest
}: MenubarItemProps) {
  const ctx = useMenubarContext('MenubarItem');

  return (
    <button
      type="button"
      data-disabled={disabled || undefined}
      className={cx(
        'pines-menubar__item',
        (inset || checked !== undefined) && 'pines-menubar__item--inset',
        disabled && 'pines-menubar__item--disabled',
        className,
      )}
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

export function MenubarSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cx('pines-menubar__separator', className)} {...rest} />;
}

export interface MenubarSubProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
}

export function MenubarSub({ label, className, children, ...rest }: MenubarSubProps) {
  return (
    <div className={cx('pines-menubar__sub', className)} {...rest}>
      <div className="pines-menubar__item">
        <span>{label}</span>
        <svg
          className="pines-menubar__sub-chevron"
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
      <div className="pines-menubar__sub-positioner">
        <div className="pines-menubar__sub-content">{children}</div>
      </div>
    </div>
  );
}
