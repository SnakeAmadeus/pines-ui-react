import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import { useClickAway } from '../internal/useClickAway';
import { useMountTransition } from '../internal/useMountTransition';
import './PinesUISlideOver.scss';

interface SlideOverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const SlideOverContext = createContext<SlideOverContextValue | null>(null);

export interface SlideOverProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

export function SlideOver({ open, defaultOpen = false, onOpenChange, children }: SlideOverProps) {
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
    <SlideOverContext.Provider value={{ open: isOpen, setOpen }}>
      {children}
    </SlideOverContext.Provider>
  );
}

function useSlideOverContext(component: string) {
  const ctx = useContext(SlideOverContext);
  if (!ctx) throw new Error(`${component} must be used inside <SlideOver>`);
  return ctx;
}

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

export function SlideOverContent({ title, className, children, ...rest }: SlideOverContentProps) {
  const { open, setOpen } = useSlideOverContext('SlideOverContent');
  const { mounted, stage } = useMountTransition(open, 700);
  const panelRef = useRef<HTMLDivElement>(null);
  useClickAway(panelRef, open, () => setOpen(false));

  if (!mounted) return null;

  return createPortal(
    <div className="pines-slide-over">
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
