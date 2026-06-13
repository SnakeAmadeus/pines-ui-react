import {
  Children,
  Fragment,
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import './PinesUIBreadcrumbs.scss';

export type BreadcrumbsSeparator = '>' | '/' | '|' | '\\';

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /** Draw the rounded border around the trail (default true). */
  showBorder?: boolean;
  /** Separator between items; '>' renders the default chevron icon. */
  separator?: BreadcrumbsSeparator;
}

export interface BreadcrumbsItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the current page; renders with the active style and no link cursor. */
  active?: boolean;
  /** Optional leading icon rendered before the item text. */
  icon?: ReactNode;
}

function Separator({ separator }: { separator: BreadcrumbsSeparator }) {
  if (separator === '>') {
    return (
      <svg
        className="pines-breadcrumbs__chevron"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M10 8.013l4 4-4 4"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }
  return (
    <span className="pines-breadcrumbs__separator-char" aria-hidden="true">
      {separator}
    </span>
  );
}

/**
 * A breadcrumb trail showing the path to the current page.
 *
 * @example
 * ```tsx
 * <Breadcrumbs showBorder separator=">">
 *   <BreadcrumbsItem href="/" icon={<HomeIcon />}>Dashboard</BreadcrumbsItem>
 *   <BreadcrumbsItem href="/settings" icon={<CogIcon />}>Settings</BreadcrumbsItem>
 *   <BreadcrumbsItem active>Adam Wathan</BreadcrumbsItem>
 * </Breadcrumbs>
 * ```
 */
export function Breadcrumbs({
  showBorder = true,
  separator = '>',
  className,
  children,
  ...rest
}: BreadcrumbsProps) {
  const items = Children.toArray(children);
  return (
    <nav
      className={cx('pines-breadcrumbs', showBorder && 'pines-breadcrumbs--bordered', className)}
      {...rest}
    >
      <ol className="pines-breadcrumbs__list">
        {items.map((child, i) => (
          <Fragment key={i}>
            {i > 0 && <Separator separator={separator} />}
            {child}
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

/**
 * A single link or segment within `Breadcrumbs`.
 */
export function BreadcrumbsItem({ active, icon, className, children, ...rest }: BreadcrumbsItemProps) {
  return (
    <li className="pines-breadcrumbs__item">
      <a
        className={cx(
          'pines-breadcrumbs__link',
          icon ? 'pines-breadcrumbs__link--with-icon' : null,
          active && 'pines-breadcrumbs__link--active',
          className,
        )}
        aria-current={active ? 'page' : undefined}
        {...rest}
      >
        {icon && <span className="pines-breadcrumbs__icon">{icon}</span>}
        {children}
      </a>
    </li>
  );
}
