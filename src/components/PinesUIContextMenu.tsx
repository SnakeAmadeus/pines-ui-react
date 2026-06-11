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
  onSelect?: () => void;
}

export function ContextMenuItem({
  shortcut,
  disabled,
  onSelect,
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
        disabled && 'pines-context-menu__item--disabled',
        className,
      )}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        ctx?.close();
      }}
      {...rest}
    >
      <span>{children}</span>
      {shortcut && <span className="pines-context-menu__shortcut">{shortcut}</span>}
    </div>
  );
}

export function ContextMenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cx('pines-context-menu__separator', className)} {...rest} />;
}
