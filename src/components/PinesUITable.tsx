import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUITable.scss';

export function Table({ className, children, ...rest }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="pines-table__scroll">
      <table className={cx('pines-table', className)} {...rest}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cx('pines-table__header', className)} {...rest} />;
}

export function TableBody({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cx('pines-table__body', className)} {...rest} />;
}

export function TableRow({ className, ...rest }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={cx('pines-table__row', className)} {...rest} />;
}

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'right' | 'center';
}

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
