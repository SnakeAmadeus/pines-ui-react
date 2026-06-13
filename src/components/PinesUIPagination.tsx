import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUIPagination.scss';

export interface PaginationProps extends HTMLAttributes<HTMLDivElement> {
  /** Current page (1-based). */
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  /** Optional summary text rendered on the left ("Showing 1 to 10 of 89 results"). */
  summary?: ReactNode;
  /** How many pages to show around the current page (default 1). */
  siblings?: number;
  /** Hover background of the page links; any CSS color. Default none. */
  hoverBgColor?: string;
  /** Hover text color of the page links; any CSS color. Default near-black. */
  hoverTextColor?: string;
  /** Animate the underline under hovered page numbers (default true). */
  hoverUnderline?: boolean;
}

function range(start: number, end: number): number[] {
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => start + i);
}

/**
 * Industry-standard pagination windowing (the MUI/Google style): one boundary
 * page on each end, a sibling window around the current page, ellipses only
 * when they hide two or more pages, and a constant item count so the bar
 * doesn't jump while navigating.
 */
function pageItems(page: number, count: number, siblings: number): Array<number | '...'> {
  const boundary = 1;
  const startPages = range(1, Math.min(boundary, count));
  const endPages = range(Math.max(count - boundary + 1, boundary + 1), count);

  const siblingsStart = Math.max(
    Math.min(page - siblings, count - boundary - siblings * 2 - 1),
    boundary + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblings, boundary + siblings * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : count - 1,
  );

  const items: Array<number | '...'> = [...startPages];

  if (siblingsStart > boundary + 2) {
    items.push('...');
  } else if (boundary + 1 < count - boundary) {
    items.push(boundary + 1);
  }

  items.push(...range(siblingsStart, siblingsEnd));

  if (siblingsEnd < count - boundary - 1) {
    items.push('...');
  } else if (count - boundary > boundary) {
    items.push(count - boundary);
  }

  items.push(...endPages);
  return items;
}

/**
 * A page navigation control with previous/next and numbered pages.
 *
 * @example
 * ```tsx
 * <Pagination
 *   page={page}
 *   totalPages={20}
 *   onPageChange={setPage}
 *   siblings={1}
 *   hoverBgColor="#f9fafb"
 *   hoverTextColor="#171717"
 *   hoverUnderline
 *   summary={<>Showing <strong>1</strong> to <strong>10</strong> of <strong>89</strong> results</>}
 * />
 * ```
 */
export function Pagination({
  page,
  totalPages,
  onPageChange,
  summary,
  siblings = 1,
  hoverBgColor,
  hoverTextColor,
  hoverUnderline = true,
  className,
  style,
  ...rest
}: PaginationProps) {
  const go = (p: number) => {
    if (p >= 1 && p <= totalPages && p !== page) onPageChange?.(p);
  };

  return (
    <div
      className={cx(
        'pines-pagination',
        !hoverUnderline && 'pines-pagination--no-hover-underline',
        className,
      )}
      style={
        {
          ...(hoverBgColor ? { '--pines-pagination-hover-bg': hoverBgColor } : null),
          ...(hoverTextColor ? { '--pines-pagination-hover-text': hoverTextColor } : null),
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {summary && <p className="pines-pagination__summary">{summary}</p>}
      <nav>
        <ul className="pines-pagination__list">
          <li className="pines-pagination__item">
            <button
              type="button"
              className="pines-pagination__link pines-pagination__link--prev"
              onClick={() => go(page - 1)}
            >
              <span>Previous</span>
            </button>
          </li>
          {pageItems(page, totalPages, siblings).map((p, i) =>
            p === '...' ? (
              <li key={`gap-${i}`} className="pines-pagination__item pines-pagination__item--page">
                <div className="pines-pagination__ellipsis">
                  <span>...</span>
                </div>
              </li>
            ) : (
              <li key={p} className="pines-pagination__item pines-pagination__item--page">
                <button
                  type="button"
                  aria-current={p === page ? 'page' : undefined}
                  className={cx(
                    'pines-pagination__link',
                    p === page && 'pines-pagination__link--current',
                  )}
                  onClick={() => go(p)}
                >
                  <span>{p}</span>
                  <span className="pines-pagination__underline" />
                </button>
              </li>
            ),
          )}
          <li className="pines-pagination__item">
            <button
              type="button"
              className="pines-pagination__link pines-pagination__link--next"
              onClick={() => go(page + 1)}
            >
              <span>Next</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
