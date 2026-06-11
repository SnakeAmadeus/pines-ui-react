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
import { useMountTransition } from '../internal/useMountTransition';
import './PinesUIDropdownMenu.scss';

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

export function DropdownMenuTrigger({ children }: { children: ReactNode }) {
  const { open, setOpen } = useDropdownMenuContext('DropdownMenuTrigger');
  return (
    <span className="pines-dropdown__trigger" onClick={() => setOpen(!open)}>
      {children}
    </span>
  );
}

export function DropdownMenuContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { open } = useDropdownMenuContext('DropdownMenuContent');
  const { mounted, stage } = useMountTransition(open, 200);
  if (!mounted) return null;

  return (
    <div className={cx('pines-dropdown__positioner', `pines-dropdown__positioner--${stage}`)}>
      <div role="menu" className={cx('pines-dropdown__content', className)} {...rest}>
        {children}
      </div>
    </div>
  );
}

export function DropdownMenuLabel({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-dropdown__label', className)} {...rest} />;
}

export function DropdownMenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cx('pines-dropdown__separator', className)} {...rest} />;
}

export interface DropdownMenuItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Optional trailing keyboard shortcut hint. */
  shortcut?: ReactNode;
  disabled?: boolean;
  /** Called when the item is picked; the menu closes afterwards. */
  onSelect?: () => void;
  /** Keep the menu open after selecting. */
  keepOpen?: boolean;
}

export function DropdownMenuItem({
  icon,
  shortcut,
  disabled,
  onSelect,
  keepOpen,
  className,
  children,
  ...rest
}: DropdownMenuItemProps) {
  const { setOpen } = useDropdownMenuContext('DropdownMenuItem');
  return (
    <div
      role="menuitem"
      data-disabled={disabled || undefined}
      className={cx('pines-dropdown__item', disabled && 'pines-dropdown__item--disabled', className)}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        if (!keepOpen) setOpen(false);
      }}
      {...rest}
    >
      {icon && <span className="pines-dropdown__item-icon">{icon}</span>}
      <span>{children}</span>
      {shortcut && <span className="pines-dropdown__shortcut">{shortcut}</span>}
    </div>
  );
}

export interface DropdownMenuSubProps extends HTMLAttributes<HTMLDivElement> {
  /** Label of the parent item that reveals the submenu on hover. */
  label: ReactNode;
  icon?: ReactNode;
}

export function DropdownMenuSub({ label, icon, className, children, ...rest }: DropdownMenuSubProps) {
  return (
    <div className={cx('pines-dropdown__sub', className)} {...rest}>
      <div className="pines-dropdown__item">
        {icon && <span className="pines-dropdown__item-icon">{icon}</span>}
        <span>{label}</span>
        <svg
          className="pines-dropdown__sub-chevron"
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
      <div className="pines-dropdown__sub-positioner">
        <div className="pines-dropdown__sub-content">{children}</div>
      </div>
    </div>
  );
}
