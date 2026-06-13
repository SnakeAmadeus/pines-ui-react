import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import { useClickAway } from '../internal/useClickAway';
import { useMountTransition } from '../internal/useMountTransition';
import './PinesUISlideOver.scss';

export type SlideOverPosition = 'left' | 'right';

interface SlideOverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  position: SlideOverPosition;
  duration: number;
}

const SlideOverContext = createContext<SlideOverContextValue | null>(null);

export interface SlideOverProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Which edge the panel slides in from (default 'right'). */
  position?: SlideOverPosition;
  /** Slide animation duration in ms (default 500). */
  duration?: number;
  children: ReactNode;
}

/**
 * A panel that slides in from the left or right edge of the screen.
 *
 * @example
 * ```tsx
 * <SlideOver position="right" duration={500}>
 *   <SlideOverTrigger><Button>Open</Button></SlideOverTrigger>
 *   <SlideOverContent title="Slide Over Title">…panel body…</SlideOverContent>
 * </SlideOver>
 * ```
 */
export function SlideOver({
  open,
  defaultOpen = false,
  onOpenChange,
  position = 'right',
  duration = 500,
  children,
}: SlideOverProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const isOpen = open ?? internal;

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };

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
    <SlideOverContext.Provider value={{ open: isOpen, setOpen, position, duration }}>
      {children}
    </SlideOverContext.Provider>
  );
}

function useSlideOverContext(component: string) {
  const ctx = useContext(SlideOverContext);
  if (!ctx) throw new Error(`${component} must be used inside <SlideOver>`);
  return ctx;
}

/**
 * The element that opens its `SlideOver`.
 */
export function SlideOverTrigger({ children }: { children: ReactNode }) {
  const { setOpen } = useSlideOverContext('SlideOverTrigger');
  return (
    <span className="pines-slide-over__trigger" onClick={() => setOpen(true)}>
      {children}
    </span>
  );
}

export interface SlideOverContentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
}

/**
 * The sliding panel surface shown inside a `SlideOver`.
 */
export function SlideOverContent({ title, className, children, ...rest }: SlideOverContentProps) {
  const { open, setOpen, position, duration } = useSlideOverContext('SlideOverContent');
  const { mounted, stage } = useMountTransition(open, duration);
  const panelRef = useRef<HTMLDivElement>(null);
  useClickAway(panelRef, open, () => setOpen(false));

  if (!mounted) return null;

  const durationStyle = { '--pines-slide-over-duration': `${duration}ms` } as CSSProperties;

  return createPortal(
    <div className={cx('pines-slide-over', `pines-slide-over--${position}`)} style={durationStyle}>
      <div className={cx('pines-slide-over__overlay', `pines-slide-over__overlay--${stage}`)} />
      <div className="pines-slide-over__viewport">
        <div className="pines-slide-over__dock">
          <div
            ref={panelRef}
            className={cx('pines-slide-over__panel', `pines-slide-over__panel--${stage}`, className)}
            {...rest}
          >
            <div className="pines-slide-over__inner">
              <div className="pines-slide-over__header">
                {title && <h2 className="pines-slide-over__title">{title}</h2>}
                <button type="button" className="pines-slide-over__close" onClick={() => setOpen(false)}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Close</span>
                </button>
              </div>
              <div className="pines-slide-over__body">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
