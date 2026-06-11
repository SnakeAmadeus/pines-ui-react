import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import { useClickAway } from '../internal/useClickAway';
import './PinesUIPopover.scss';

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  position: 'top' | 'bottom';
  rootRef: React.RefObject<HTMLDivElement | null>;
  setPosition: (p: 'top' | 'bottom') => void;
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

function usePopoverContext(component: string) {
  const ctx = useContext(PopoverContext);
  if (!ctx) throw new Error(`${component} must be used inside <Popover>`);
  return ctx;
}

export interface PopoverProps extends HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Popover({
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: PopoverProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const [position, setPosition] = useState<'top' | 'bottom'>('bottom');
  const isOpen = open ?? internal;
  const rootRef = useRef<HTMLDivElement>(null);

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  useClickAway(rootRef, isOpen, () => setOpen(false));

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <PopoverContext.Provider value={{ open: isOpen, setOpen, position, setPosition, rootRef }}>
      <div ref={rootRef} className={cx('pines-popover', className)} {...rest}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

export function PopoverTrigger({ children }: { children: ReactNode }) {
  const { open, setOpen } = usePopoverContext('PopoverTrigger');
  return (
    <span className="pines-popover__trigger" onClick={() => setOpen(!open)}>
      {children}
    </span>
  );
}

export interface PopoverContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Show the arrow pointing at the trigger. */
  arrow?: boolean;
  /** Gap between trigger and panel in px. */
  offset?: number;
}

export function PopoverContent({
  arrow = true,
  offset = 8,
  className,
  children,
  ...rest
}: PopoverContentProps) {
  const { open, position, setPosition, rootRef } = usePopoverContext('PopoverContent');
  const panelRef = useRef<HTMLDivElement>(null);

  // Flip above the trigger when there's not enough room below (Pines'
  // popoverPositionCalculate).
  useLayoutEffect(() => {
    if (!open) return;
    const update = () => {
      const trigger = rootRef.current;
      const panel = panelRef.current;
      if (!trigger || !panel) return;
      const fitsBelow =
        window.innerHeight >=
        trigger.getBoundingClientRect().top + trigger.offsetHeight + offset + panel.offsetHeight;
      setPosition(fitsBelow ? 'bottom' : 'top');
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [open, offset, rootRef, setPosition]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      className={cx('pines-popover__positioner', `pines-popover__positioner--${position}`)}
    >
      <div className={cx('pines-popover__content', className)} {...rest}>
        {arrow && (
          <div className={cx('pines-popover__arrow-wrap', `pines-popover__arrow-wrap--${position}`)}>
            <div className={cx('pines-popover__arrow', `pines-popover__arrow--${position}`)} />
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
