import { Children, Fragment, type AnchorHTMLAttributes, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIBreadcrumbs.scss';

export interface BreadcrumbsItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the current page; renders with the active style and no link cursor. */
  active?: boolean;
}

export function Breadcrumbs({ className, children, ...rest }: HTMLAttributes<HTMLElement>) {
  const items = Children.toArray(children);
  return (
    <nav className={cx('pines-breadcrumbs', className)} {...rest}>
      <ol className="pines-breadcrumbs__list">
        {items.map((child, i) => (
          <Fragment key={i}>
            {i > 0 && (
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
            )}
            {child}
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

export function BreadcrumbsItem({ active, className, ...rest }: BreadcrumbsItemProps) {
  return (
    <li className="pines-breadcrumbs__item">
      <a
        className={cx(
          'pines-breadcrumbs__link',
          active && 'pines-breadcrumbs__link--active',
          className,
        )}
        aria-current={active ? 'page' : undefined}
        {...rest}
      />
    </li>
  );
}
