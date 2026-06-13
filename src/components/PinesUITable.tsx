import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUITable.scss';

export type TableVariant = 'normal' | 'zebra' | 'header';

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  /** 'zebra' stripes alternate rows; 'header' adds a shaded, bordered card. */
  variant?: TableVariant;
}

/**
 * A styled data table; choose a normal, zebra-striped, or header variant.
 *
 * @example
 * ```tsx
 * <Table>
 *   <TableHeader>
 *     <TableRow>
 *       <TableHead>Name</TableHead>
 *       <TableHead align="right">Action</TableHead>
 *     </TableRow>
 *   </TableHeader>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell emphasized>Richard Hendricks</TableCell>
 *       <TableCell align="right"><a href="#">Edit</a></TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 * ```
 */
export function Table({ variant = 'normal', className, children, ...rest }: TableProps) {
  return (
    <div className="pines-table__scroll">
      <div className={cx('pines-table__frame', `pines-table__frame--${variant}`)}>
        <table className={cx('pines-table', `pines-table--${variant}`, className)} {...rest}>
          {children}
        </table>
      </div>
    </div>
  );
}

/**
 * The `<thead>` region of a `Table`.
 */
export function TableHeader({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cx('pines-table__header', className)} {...rest} />;
}

/**
 * The `<tbody>` region of a `Table`.
 */
export function TableBody({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cx('pines-table__body', className)} {...rest} />;
}

/**
 * A row within a `Table`.
 */
export function TableRow({ className, ...rest }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={cx('pines-table__row', className)} {...rest} />;
}

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'right' | 'center';
}

/**
 * A header cell (`<th>`) within a `Table`.
 */
export function TableHead({ align = 'left', className, ...rest }: TableHeadProps) {
  return (
    <th
      className={cx('pines-table__head', `pines-table__cell--${align}`, className)}
      {...rest}
    />
  );
}

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'right' | 'center';
  /** Use the emphasized (medium weight) text style. */
  emphasized?: boolean;
}

/**
 * A data cell (`<td>`) within a `Table`.
 */
export function TableCell({ align = 'left', emphasized, className, ...rest }: TableCellProps) {
  return (
    <td
      className={cx(
        'pines-table__cell',
        `pines-table__cell--${align}`,
        emphasized && 'pines-table__cell--emphasized',
        className,
      )}
      {...rest}
    />
  );
}
