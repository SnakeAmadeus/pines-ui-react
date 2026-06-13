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
import './PinesUIModal.scss';

export type ModalVariant = 'default' | 'white-blur' | 'dim-blur';

interface ModalContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  variant: ModalVariant;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export interface ModalProps {
  /** Controlled open state (the official modalOpen property). */
  modalOpen?: boolean;
  /** Alias of modalOpen. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Overlay/panel styling: blurred white, blurred dim, or the plain default. */
  variant?: ModalVariant;
  children: ReactNode;
}

/**
 * A centered dialog overlay opened from a trigger, with a backdrop.
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false);
 *
 * <Modal modalOpen={open} onOpenChange={setOpen} variant="white-blur">
 *   <ModalTrigger><Button>Open</Button></ModalTrigger>
 *   <ModalContent>
 *     <ModalTitle>Modal Title</ModalTitle>
 *     <p>This is placeholder text.</p>
 *   </ModalContent>
 * </Modal>
 * ```
 */
export function Modal({
  modalOpen,
  open,
  defaultOpen = false,
  onOpenChange,
  variant = 'default',
  children,
}: ModalProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const controlled = open ?? modalOpen;
  const isOpen = controlled ?? internal;

  const setOpen = (next: boolean) => {
    if (controlled === undefined) setInternal(next);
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
    <ModalContext.Provider value={{ open: isOpen, setOpen, variant }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModalContext(component: string) {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error(`${component} must be used inside <Modal>`);
  return ctx;
}

/** Wraps its children in a click handler that opens the modal. */
export function ModalTrigger({ children }: { children: ReactNode }) {
  const { setOpen } = useModalContext('ModalTrigger');
  return (
    <span className="pines-modal__trigger" onClick={() => setOpen(true)}>
      {children}
    </span>
  );
}

export interface ModalContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Hide the default top-right close button. */
  hideCloseButton?: boolean;
}

/**
 * The dialog surface shown inside a `Modal`.
 */
export function ModalContent({ hideCloseButton, className, children, ...rest }: ModalContentProps) {
  const { open, setOpen, variant } = useModalContext('ModalContent');
  const { mounted, stage } = useMountTransition(open, 300);
  if (!mounted) return null;

  return createPortal(
    <div className="pines-modal">
      <div
        className={cx(
          'pines-modal__overlay',
          variant !== 'default' && `pines-modal__overlay--${variant}`,
          `pines-modal__overlay--${stage}`,
        )}
        onClick={() => setOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cx(
          'pines-modal__panel',
          variant !== 'default' && `pines-modal__panel--${variant}`,
          `pines-modal__panel--${stage}`,
          className,
        )}
        {...rest}
      >
        {!hideCloseButton && (
          <button
            type="button"
            aria-label="Close"
            className="pines-modal__close"
            onClick={() => setOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        {children}
      </div>
    </div>,
    document.body,
  );
}

/**
 * The heading of a `Modal`.
 */
export function ModalTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cx('pines-modal__title', className)} {...rest} />;
}
