import {
  createContext,
  useContext,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import { useClickAway } from '../internal/useClickAway';
import './PinesUIContextMenu.scss';

interface ContextMenuContextValue {
  close: () => void;
}

const ContextMenuContext = createContext<ContextMenuContextValue | null>(null);

export interface ContextMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** The right-clickable area. */
  trigger: ReactNode;
}

export function ContextMenu({ trigger, className, children, ...rest }: ContextMenuProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useClickAway(menuRef, open, () => setOpen(false));

  return (
    <ContextMenuContext.Provider value={{ close: () => setOpen(false) }}>
      <div
        ref={rootRef}
        className={cx('pines-context-menu', className)}
        onContextMenu={(event) => {
          event.preventDefault();
          const bounds = rootRef.current!.getBoundingClientRect();
          setPos({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
          setOpen(true);
        }}
        {...rest}
      >
        {trigger}
        {open && (
          <div
            ref={menuRef}
            role="menu"
            className="pines-context-menu__content"
            style={{ left: pos.x, top: pos.y }}
          >
            {children}
          </div>
        )}
      </div>
    </ContextMenuContext.Provider>
  );
}

export interface ContextMenuItemProps extends HTMLAttributes<HTMLDivElement> {
  shortcut?: ReactNode;
  disabled?: boolean;
  /** Shows a check (or dot) in the inset gutter. */
  checked?: boolean;
  /** Gutter indicator style when checked. */
  indicator?: 'check' | 'dot';
  /** Indents the label to align with checkable items. */
  inset?: boolean;
  onSelect?: () => void;
  /** Keep the menu open after selecting. */
  keepOpen?: boolean;
}

export function ContextMenuItem({
  shortcut,
  disabled,
  checked,
  indicator = 'check',
  inset,
  onSelect,
  keepOpen,
  className,
  children,
  ...rest
}: ContextMenuItemProps) {
  const ctx = useContext(ContextMenuContext);
  return (
    <div
      role="menuitem"
      data-disabled={disabled || undefined}
      className={cx(
        'pines-context-menu__item',
        (inset || checked !== undefined) && 'pines-context-menu__item--inset',
        disabled && 'pines-context-menu__item--disabled',
        className,
      )}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        if (!keepOpen) ctx?.close();
      }}
      {...rest}
    >
      {checked && (
        <span className="pines-context-menu__indicator">
          {indicator === 'dot' ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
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
      {shortcut && <span className="pines-context-menu__shortcut">{shortcut}</span>}
    </div>
  );
}

export function ContextMenuLabel({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-context-menu__label', className)} {...rest} />;
}

export function ContextMenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cx('pines-context-menu__separator', className)} {...rest} />;
}

export interface ContextMenuSubProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
}

export function ContextMenuSub({ label, className, children, ...rest }: ContextMenuSubProps) {
  return (
    <div className={cx('pines-context-menu__sub', className)} {...rest}>
      <div className="pines-context-menu__item pines-context-menu__item--inset">
        <span>{label}</span>
        <svg
          className="pines-context-menu__sub-chevron"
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
      <div className="pines-context-menu__sub-positioner">
        <div className="pines-context-menu__sub-content">{children}</div>
      </div>
    </div>
  );
}
