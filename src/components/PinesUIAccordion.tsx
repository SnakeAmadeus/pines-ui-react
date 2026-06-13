import {
  Children,
  createContext,
  useContext,
  useId,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import './PinesUIAccordion.scss';

interface AccordionContextValue {
  activeId: string | null;
  toggle: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  /** Underline the item title while hovering it (default true). */
  hoverUnderline?: boolean;
  /** Shade the hovered item's background (default false). */
  hoverShade?: boolean;
}

/**
 * A vertically stacked set of collapsible sections; opening one reveals its content.
 *
 * @example
 * ```tsx
 * <Accordion hoverUnderline hoverShade={false}>
 *   <AccordionItem title="What is Pines?">
 *     Pines is a UI library built for AlpineJS and TailwindCSS.
 *   </AccordionItem>
 *   <AccordionItem title="Rich content">
 *     <p>Items handle basic rich text: <b>bold</b>, <a href="…">links</a>, <span>spans</span>,<br />
 *     line breaks, and paragraphs.</p>
 *     <img src="/photo.jpg" alt="" />
 *   </AccordionItem>
 * </Accordion>
 * ```
 */
export function Accordion({
  hoverUnderline = true,
  hoverShade = false,
  className,
  children,
  ...rest
}: AccordionProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const toggle = (id: string) => setActiveId((cur) => (cur === id ? null : id));

  return (
    <AccordionContext.Provider value={{ activeId, toggle }}>
      <div
        className={cx(
          'pines-accordion',
          hoverUnderline && 'pines-accordion--hover-underline',
          hoverShade && 'pines-accordion--hover-shade',
          className,
        )}
        {...rest}
      >
        {/* Children.toArray assigns stable positional keys to items the
            caller didn't key explicitly; explicit keys are preserved. */}
        {Children.toArray(children)}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The always-visible header of the item. */
  title: ReactNode;
}

/**
 * A single collapsible section of an `Accordion`, opened by its `title` header.
 */
export function AccordionItem({ title, className, children, ...rest }: AccordionItemProps) {
  const ctx = useContext(AccordionContext);
  const id = useId();
  if (!ctx) throw new Error('AccordionItem must be used inside <Accordion>');
  const open = ctx.activeId === id;

  return (
    <div className={cx('pines-accordion__item', className)} {...rest}>
      <button
        type="button"
        aria-expanded={open}
        className="pines-accordion__trigger"
        onClick={() => ctx.toggle(id)}
      >
        <span>{title}</span>
        <svg
          className={cx('pines-accordion__chevron', open && 'pines-accordion__chevron--open')}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div className={cx('pines-accordion__collapse', open && 'pines-accordion__collapse--open')}>
        <div className="pines-accordion__collapse-inner">
          <div className="pines-accordion__content">{children}</div>
        </div>
      </div>
    </div>
  );
}
