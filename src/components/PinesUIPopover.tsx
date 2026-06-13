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
import { useMountTransition } from '../internal/useMountTransition';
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
  /** Controlled open state (the official popoverOpen). */
  popoverOpen?: boolean;
  /** Alias of popoverOpen. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * A small floating panel anchored to a trigger, with an optional arrow and auto-focus.
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false);
 *
 * <Popover popoverOpen={open} onOpenChange={setOpen}>
 *   <PopoverTrigger>
 *     <PopoverButton aria-label="Open popover"><SlidersIcon /></PopoverButton>
 *   </PopoverTrigger>
 *   <PopoverContent popoverArrow popoverOffset={8} popoverPosition="bottom">
 *     …panel content…
 *   </PopoverContent>
 * </Popover>
 * ```
 */
export function Popover({
  popoverOpen,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: PopoverProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const [position, setPosition] = useState<'top' | 'bottom'>('bottom');
  const controlled = open ?? popoverOpen;
  const isOpen = controlled ?? internal;
  const rootRef = useRef<HTMLDivElement>(null);

  const setOpen = (next: boolean) => {
    if (controlled === undefined) setInternal(next);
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

/**
 * The element that toggles its `Popover`.
 */
export function PopoverTrigger({ children }: { children: ReactNode }) {
  const { open, setOpen } = usePopoverContext('PopoverTrigger');
  return (
    <span className="pines-popover__trigger" onClick={() => setOpen(!open)}>
      {children}
    </span>
  );
}

/**
 * The official popover trigger button: a round white bordered button when it
 * holds a lone icon, widening into a pill for icon + text (a single icon may
 * sit before or after the text; its position in the children decides).
 */
export function PopoverButton({
  className,
  type = 'button',
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={cx('pines-popover__button', className)} {...rest} />;
}

export interface PopoverContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Show the arrow pointing at the trigger (the official popoverArrow). */
  popoverArrow?: boolean;
  /** Gap in px between trigger and panel (the official popoverOffset). */
  popoverOffset?: number;
  /** Preferred placement (the official popoverPosition); the position
   * calculation flips it when there isn't room. */
  popoverPosition?: 'top' | 'bottom';
}

/**
 * The floating panel shown by a `Popover`.
 */
export function PopoverContent({
  popoverArrow = true,
  popoverOffset = 8,
  popoverPosition = 'bottom',
  className,
  children,
  ...rest
}: PopoverContentProps) {
  const { open, position, setPosition, rootRef } = usePopoverContext('PopoverContent');
  const panelRef = useRef<HTMLDivElement>(null);
  // the official panel uses Alpine's bare x-transition: 150ms in / 75ms out
  const { mounted, stage } = useMountTransition(open, 75);

  // the official popoverHeightCalculate + popoverPositionCalculate: measure
  // the panel (the official popoverHeight) and flip above the trigger when
  // window.innerHeight < triggerTop + triggerHeight + offset + panelHeight
  useLayoutEffect(() => {
    if (!open || !mounted) {
      setPosition(popoverPosition);
      return;
    }
    const update = () => {
      const trigger = rootRef.current;
      const panel = panelRef.current;
      if (!trigger || !panel) return;
      const popoverHeight = panel.offsetHeight;
      const fitsBelow =
        window.innerHeight >=
        trigger.getBoundingClientRect().top +
          trigger.offsetHeight +
          popoverOffset +
          popoverHeight;
      setPosition(fitsBelow ? 'bottom' : 'top');
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [open, mounted, popoverOffset, popoverPosition, rootRef, setPosition]);

  // the official behavior: focus the first field inside when opening
  useEffect(() => {
    if (!open || !mounted) return;
    panelRef.current
      ?.querySelector<HTMLElement>('input, textarea, select, [autofocus]')
      ?.focus();
  }, [open, mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={panelRef}
      className={cx('pines-popover__positioner', `pines-popover__positioner--${position}`)}
      style={position === 'bottom' ? { marginTop: popoverOffset } : { marginBottom: popoverOffset }}
    >
      <div
        className={cx('pines-popover__content', `pines-popover__content--${stage}`, className)}
        {...rest}
      >
        {popoverArrow && (
          <div className={cx('pines-popover__arrow-wrap', `pines-popover__arrow-wrap--${position}`)}>
            <div className={cx('pines-popover__arrow', `pines-popover__arrow--${position}`)} />
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
