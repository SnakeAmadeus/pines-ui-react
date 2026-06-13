import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
} from 'react';
import { cx } from '../internal/cx';
import './PinesUITabs.scss';

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

export type TabsVariant = 'normal' | 'snake';

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled active tab value. */
  value?: string;
  /** Initial tab when uncontrolled. */
  defaultValue: string;
  onValueChange?: (value: string) => void;
  /** Marker style: the white sliding pill ('normal') or the gray snake ('snake'). */
  variant?: TabsVariant;
}

/**
 * A tabbed interface that switches between panels; normal or snake variant.
 *
 * @example
 * ```tsx
 * <Tabs defaultValue="account" onValueChange={…}>
 *   <TabsList>
 *     <TabsTrigger value="account">Account</TabsTrigger>
 *     <TabsTrigger value="password">Password</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value="account">…</TabsContent>
 *   <TabsContent value="password">…</TabsContent>
 * </Tabs>
 * ```
 */
export function Tabs({
  value,
  defaultValue,
  onValueChange,
  variant = 'normal',
  className,
  children,
  ...rest
}: TabsProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;

  const setValue = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <TabsContext.Provider value={{ value: current, setValue }}>
      <div className={cx('pines-tabs', `pines-tabs--${variant}`, className)} {...rest}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

/**
 * The row of tab triggers within `Tabs`.
 */
export function TabsList({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ctx = useContext(TabsContext);
  const listRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);

  // Move the sliding marker under the active trigger (Pines' tabRepositionMarker)
  const reposition = () => {
    const list = listRef.current;
    const marker = markerRef.current;
    if (!list || !marker) return;
    const active = list.querySelector<HTMLButtonElement>('.pines-tabs__trigger--active');
    if (!active) return;
    marker.style.width = `${active.offsetWidth}px`;
    marker.style.height = `${active.offsetHeight}px`;
    marker.style.left = `${active.offsetLeft}px`;
  };

  useLayoutEffect(reposition, [ctx?.value, children]);
  useEffect(() => {
    window.addEventListener('resize', reposition);
    return () => window.removeEventListener('resize', reposition);
  }, []);

  return (
    <div ref={listRef} className={cx('pines-tabs__list', className)} {...rest}>
      {children}
      <div ref={markerRef} className="pines-tabs__marker">
        <div className="pines-tabs__marker-inner" />
      </div>
    </div>
  );
}

export interface TabsTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

/**
 * A single clickable tab button within a `TabsList`.
 */
export function TabsTrigger({ value, className, ...rest }: TabsTriggerProps) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('TabsTrigger must be used inside <Tabs>');
  const active = ctx.value === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={cx('pines-tabs__trigger', active && 'pines-tabs__trigger--active', className)}
      onClick={() => ctx.setValue(value)}
      {...rest}
    />
  );
}

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

/**
 * The panel shown for the active tab within `Tabs`.
 */
export function TabsContent({ value, className, ...rest }: TabsContentProps) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('TabsContent must be used inside <Tabs>');
  if (ctx.value !== value) return null;

  return <div role="tabpanel" className={cx('pines-tabs__content', className)} {...rest} />;
}
