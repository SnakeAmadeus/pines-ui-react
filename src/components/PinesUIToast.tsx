import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import './PinesUIToast.scss';

export type ToastType = 'default' | 'success' | 'info' | 'warning' | 'danger';
export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  type?: ToastType;
  /** Where this toast is anchored on screen. Falls back to the provider's position. */
  position?: ToastPosition;
  /** Auto-dismiss delay in ms. */
  duration?: number;
}

interface ToastItem extends ToastOptions {
  id: number;
  leaving: boolean;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * React hook returning `{ toast }` to fire notifications. Must be used inside a `ToastProvider`.
 */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

const ICONS: Record<Exclude<ToastType, 'default'>, ReactNode> = {
  success: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  info: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
  warning: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  danger: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  ),
};

export interface ToastProviderProps {
  /** Where the toast stack is anchored on screen. */
  position?: ToastPosition;
  children: ReactNode;
}

/**
 * Provides the toast context; wrap your app once, then fire toasts via `useToast()`.
 *
 * @example
 * ```tsx
 * // 1. Wrap your app once (this position is the default for toasts):
 * <ToastProvider position="top-center">
 *   <App />
 * </ToastProvider>
 *
 * // 2. Fire toasts from any descendant:
 * const { toast } = useToast();
 * toast({
 *   title: 'Event scheduled',
 *   description: 'Friday, June 12 at 4:30pm',
 *   type: 'success',          // 'default' | 'success' | 'info' | 'warning' | 'danger'
 *   position: 'bottom-right', // override per toast; each position gets its own stack
 *   duration: 4000,            // ms; 0 disables auto-dismiss
 * });
 * ```
 */
export function ToastProvider({ position = 'top-right', children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counter = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((cur) => cur.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => setToasts((cur) => cur.filter((t) => t.id !== id)), 300);
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      const id = ++counter.current;
      setToasts((cur) => [...cur, { type: 'default', duration: 4000, ...options, id, leaving: false }]);
      const duration = options.duration ?? 4000;
      if (duration > 0) setTimeout(() => dismiss(id), duration);
    },
    [dismiss],
  );

  // group toasts by their resolved position so each corner gets its own stack
  const groups = new Map<ToastPosition, ToastItem[]>();
  for (const t of toasts) {
    const pos = t.position ?? position;
    const group = groups.get(pos);
    if (group) group.push(t);
    else groups.set(pos, [t]);
  }

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            {Array.from(groups, ([pos, items]) => (
              <div key={pos} className={cx('pines-toast-stack', `pines-toast-stack--${pos}`)}>
                {items.map((t) => (
                  <Toast key={t.id} item={t} onDismiss={() => dismiss(t.id)} fromBottom={pos.startsWith('bottom')} />
                ))}
              </div>
            ))}
          </>,
          document.body,
        )}
    </ToastContext.Provider>
  );
}

function Toast({
  item,
  onDismiss,
  fromBottom,
}: {
  item: ToastItem;
  onDismiss: () => void;
  fromBottom: boolean;
}) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setEntered(true)));
    return () => cancelAnimationFrame(raf);
  }, []);

  const type = item.type ?? 'default';

  return (
    <div
      role="status"
      className={cx(
        'pines-toast',
        fromBottom ? 'pines-toast--from-bottom' : 'pines-toast--from-top',
        entered && !item.leaving && 'pines-toast--entered',
        item.leaving && 'pines-toast--leaving',
      )}
    >
      <div className="pines-toast__body">
        {type !== 'default' && (
          <span className={cx('pines-toast__icon', `pines-toast__icon--${type}`)}>{ICONS[type]}</span>
        )}
        <div className="pines-toast__text">
          <p className="pines-toast__title">{item.title}</p>
          {item.description && <p className="pines-toast__description">{item.description}</p>}
        </div>
      </div>
      <button type="button" aria-label="Dismiss" className="pines-toast__close" onClick={onDismiss}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
