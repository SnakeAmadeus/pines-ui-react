import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import './PinesUIHoverCard.scss';

interface HoverCardContextValue {
  hovered: boolean;
}

const HoverCardContext = createContext<HoverCardContextValue | null>(null);

export interface HoverCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled visibility (the official hoverCardHovered). */
  hoverCardHovered?: boolean;
  onHoveredChange?: (hovered: boolean) => void;
  /** ms the pointer must hover before the card shows (the official hoverCardDelay). */
  hoverCardDelay?: number;
  /** ms after the pointer leaves before the card hides (the official hoverCardLeaveDelay). */
  hoverCardLeaveDelay?: number;
}

/**
 * A card that appears when the user hovers the trigger, after a short delay.
 *
 * @example
 * ```tsx
 * const [hovered, setHovered] = useState(false);
 *
 * <HoverCard
 *   hoverCardHovered={hovered}
 *   onHoveredChange={setHovered}
 *   hoverCardDelay={600}
 *   hoverCardLeaveDelay={500}
 * >
 *   <HoverCardTrigger><a href="…">@thedevdojo</a></HoverCardTrigger>
 *   <HoverCardContent>
 *     <h1>@thedevdojo</h1>
 *     <p>The creative platform for developers.</p>
 *     <footer>Joined June 2020</footer>
 *   </HoverCardContent>
 * </HoverCard>
 * ```
 */
export function HoverCard({
  hoverCardHovered,
  onHoveredChange,
  hoverCardDelay = 600,
  hoverCardLeaveDelay = 500,
  className,
  children,
  ...rest
}: HoverCardProps) {
  const [internal, setInternal] = useState(false);
  const hovered = hoverCardHovered ?? internal;
  // the official hoverCardTimout / hoverCardLeaveTimeout — managed
  // internally, callers never need to touch them
  const hoverCardTimout = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hoverCardLeaveTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const setHovered = (next: boolean) => {
    if (hoverCardHovered === undefined) setInternal(next);
    onHoveredChange?.(next);
  };

  useEffect(
    () => () => {
      clearTimeout(hoverCardTimout.current);
      clearTimeout(hoverCardLeaveTimeout.current);
    },
    [],
  );

  // the official hoverCardEnter()
  const hoverCardEnter = () => {
    clearTimeout(hoverCardLeaveTimeout.current);
    if (hovered) return;
    clearTimeout(hoverCardTimout.current);
    hoverCardTimout.current = setTimeout(() => setHovered(true), hoverCardDelay);
  };

  // the official hoverCardLeave()
  const hoverCardLeave = () => {
    clearTimeout(hoverCardTimout.current);
    if (!hovered) return;
    clearTimeout(hoverCardLeaveTimeout.current);
    hoverCardLeaveTimeout.current = setTimeout(() => setHovered(false), hoverCardLeaveDelay);
  };

  return (
    <HoverCardContext.Provider value={{ hovered }}>
      <div
        className={cx('pines-hover-card', className)}
        onMouseOver={hoverCardEnter}
        onMouseLeave={hoverCardLeave}
        {...rest}
      >
        {children}
      </div>
    </HoverCardContext.Provider>
  );
}

/**
 * The element that opens its `HoverCard` on hover.
 */
export function HoverCardTrigger({ children }: { children: ReactNode }) {
  return <span className="pines-hover-card__trigger">{children}</span>;
}

/**
 * The floating content shown by a `HoverCard`.
 */
export function HoverCardContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ctx = useContext(HoverCardContext);
  if (!ctx) throw new Error('HoverCardContent must be used inside <HoverCard>');
  if (!ctx.hovered) return null;

  return (
    <div className="pines-hover-card__positioner">
      <div className={cx('pines-hover-card__content', className)} {...rest}>
        {children}
      </div>
    </div>
  );
}
