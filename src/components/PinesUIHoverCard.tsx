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
  /** Delay in ms before the card appears. */
  openDelay?: number;
  /** Delay in ms before the card hides after the pointer leaves. */
  closeDelay?: number;
}

export function HoverCard({
  openDelay = 600,
  closeDelay = 500,
  className,
  children,
  ...rest
}: HoverCardProps) {
  const [hovered, setHovered] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(openTimer.current);
      clearTimeout(closeTimer.current);
    },
    [],
  );

  return (
    <HoverCardContext.Provider value={{ hovered }}>
      <div
        className={cx('pines-hover-card', className)}
        onMouseOver={() => {
          clearTimeout(closeTimer.current);
          if (hovered) return;
          clearTimeout(openTimer.current);
          openTimer.current = setTimeout(() => setHovered(true), openDelay);
        }}
        onMouseLeave={() => {
          clearTimeout(openTimer.current);
          if (!hovered) return;
          clearTimeout(closeTimer.current);
          closeTimer.current = setTimeout(() => setHovered(false), closeDelay);
        }}
        {...rest}
      >
        {children}
      </div>
    </HoverCardContext.Provider>
  );
}

export function HoverCardTrigger({ children }: { children: ReactNode }) {
  return <span className="pines-hover-card__trigger">{children}</span>;
}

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
