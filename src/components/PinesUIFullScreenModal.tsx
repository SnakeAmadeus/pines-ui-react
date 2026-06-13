import {
  createContext,
  useContext,
  useEffect,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import { useMountTransition } from '../internal/useMountTransition';
import './PinesUIFullScreenModal.scss';

export type FullScreenModalVariant = 'default' | 'slide';

interface FullScreenModalContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  variant: FullScreenModalVariant;
}

const FullScreenModalContext = createContext<FullScreenModalContextValue | null>(null);

export interface FullScreenModalProps {
  /** Controlled open state (the official fullscreenModal property). */
  fullscreenModal?: boolean;
  /** Alias of fullscreenModal. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 'slide' enters/leaves by sliding up from the bottom (official example). */
  variant?: FullScreenModalVariant;
  children: ReactNode;
}

/**
 * A dialog that expands to fill the entire viewport.
 *
 * @example
 * ```tsx
 * <FullScreenModal>
 *   <FullScreenModalTrigger><Button>Preview</Button></FullScreenModalTrigger>
 *   <FullScreenModalContent>…full screen content…</FullScreenModalContent>
 * </FullScreenModal>
 * ```
 */
export function FullScreenModal({
  fullscreenModal,
  open,
  defaultOpen = false,
  onOpenChange,
  variant = 'default',
  children,
}: FullScreenModalProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const controlled = open ?? fullscreenModal;
  const isOpen = controlled ?? internal;

  const setOpen = (next: boolean) => {
    if (controlled === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <FullScreenModalContext.Provider value={{ open: isOpen, setOpen, variant }}>
      {children}
    </FullScreenModalContext.Provider>
  );
}

function useFullScreenModalContext(component: string) {
  const ctx = useContext(FullScreenModalContext);
  if (!ctx) throw new Error(`${component} must be used inside <FullScreenModal>`);
  return ctx;
}

/**
 * The element that opens its `FullScreenModal`.
 */
export function FullScreenModalTrigger({ children }: { children: ReactNode }) {
  const { setOpen } = useFullScreenModalContext('FullScreenModalTrigger');
  return (
    <span className="pines-fullscreen-modal__trigger" onClick={() => setOpen(true)}>
      {children}
    </span>
  );
}

export interface FullScreenModalContentProps extends HTMLAttributes<HTMLDivElement> {
  /** URL of a decorative side image; omitted = no side panel at all. */
  sideImage?: string;
  /** Which side the image panel sits on (default 'left'). */
  sideImagePosition?: 'left' | 'right';
}

/**
 * The full-viewport surface shown inside a `FullScreenModal`.
 */
export function FullScreenModalContent({
  sideImage,
  sideImagePosition = 'left',
  className,
  children,
  ...rest
}: FullScreenModalContentProps) {
  const { open, setOpen, variant } = useFullScreenModalContext('FullScreenModalContent');
  const { mounted, stage } = useMountTransition(open, variant === 'slide' ? 300 : 150);
  if (!mounted) return null;

  const side = sideImage ? (
    <aside className="pines-fullscreen-modal__side">
      <img src={sideImage} alt="" />
    </aside>
  ) : null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className={cx(
        'pines-fullscreen-modal',
        variant === 'slide' && 'pines-fullscreen-modal--slide',
        `pines-fullscreen-modal--${stage}`,
        className,
      )}
      {...rest}
    >
      <button type="button" className="pines-fullscreen-modal__close" onClick={() => setOpen(false)}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        <span>Close</span>
      </button>
      {sideImagePosition === 'left' && side}
      <div className="pines-fullscreen-modal__body">{children}</div>
      {sideImagePosition === 'right' && side}
    </div>,
    document.body,
  );
}
