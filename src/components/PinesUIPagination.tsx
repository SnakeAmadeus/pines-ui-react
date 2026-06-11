import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/cx';
import './PinesUIPagination.scss';

export interface PaginationProps extends HTMLAttributes<HTMLDivElement> {
  /** Current page (1-based). */
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  /** Optional summary text rendered on the left ("Showing 1 to 10 of 89 results"). */
  summary?: ReactNode;
  /** How many pages to show around the current page before collapsing to "...". */
  siblings?: number;
}

function pageRange(page: number, totalPages: number, siblings: number): Array<number | '...'> {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = new Set<number>([1, totalPages]);
  for (let p = page - siblings; p <= page + siblings; p++) {
    if (p >= 1 && p <= totalPages) pages.add(p);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  const out: Array<number | '...'> = [];
  let prev = 0;
  for (const p of sorted) {
    if (prev && p - prev > 1) out.push('...');
    out.push(p);
    prev = p;
  }
  return out;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  summary,
  siblings = 1,
  className,
  ...rest
}: PaginationProps) {
  const go = (p: number) => {
    if (p >= 1 && p <= totalPages && p !== page) onPageChange?.(p);
  };

  return (
    <div className={cx('pines-pagination', className)} {...rest}>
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
          {pageRange(page, totalPages, siblings).map((p, i) =>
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
