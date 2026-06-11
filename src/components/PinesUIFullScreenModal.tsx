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

interface FullScreenModalContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const FullScreenModalContext = createContext<FullScreenModalContextValue | null>(null);

export interface FullScreenModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

export function FullScreenModal({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: FullScreenModalProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const isOpen = open ?? internal;

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternal(next);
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
    <FullScreenModalContext.Provider value={{ open: isOpen, setOpen }}>
      {children}
    </FullScreenModalContext.Provider>
  );
}

function useFullScreenModalContext(component: string) {
  const ctx = useContext(FullScreenModalContext);
  if (!ctx) throw new Error(`${component} must be used inside <FullScreenModal>`);
  return ctx;
}

export function FullScreenModalTrigger({ children }: { children: ReactNode }) {
  const { setOpen } = useFullScreenModalContext('FullScreenModalTrigger');
  return (
    <span className="pines-fullscreen-modal__trigger" onClick={() => setOpen(true)}>
      {children}
    </span>
  );
}

export function FullScreenModalContent({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  const { open, setOpen } = useFullScreenModalContext('FullScreenModalContent');
  const { mounted, stage } = useMountTransition(open, 150);
  if (!mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className={cx('pines-fullscreen-modal', `pines-fullscreen-modal--${stage}`, className)}
      {...rest}
    >
      <button type="button" className="pines-fullscreen-modal__close" onClick={() => setOpen(false)}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        <span>Close</span>
      </button>
      {children}
    </div>,
    document.body,
  );
}
