import type { HTMLAttributes, ImgHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUICard.scss';

/**
 * A surface that groups related content, optionally with an image, title, and description.
 *
 * @example
 * ```tsx
 * <Card>
 *   <CardImage src="…" alt="Product" />
 *   <CardContent>
 *     <CardTitle>Product Name</CardTitle>
 *     <CardDescription>This card can display a product or post.</CardDescription>
 *     <Button style={{ width: '100%' }}>View Product</Button>
 *   </CardContent>
 * </Card>
 * ```
 */
export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-card', className)} {...rest} />;
}

/**
 * A full-bleed image at the top of a `Card`.
 */
export function CardImage({ className, alt = '', ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <div className="pines-card__image-wrap">
      <img className={cx('pines-card__image', className)} alt={alt} {...rest} />
    </div>
  );
}

/**
 * The padded content region of a `Card`.
 */
export function CardContent({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-card__content', className)} {...rest} />;
}

/**
 * The heading of a `Card`.
 */
export function CardTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cx('pines-card__title', className)} {...rest} />;
}

/**
 * The muted supporting text of a `Card`.
 */
export function CardDescription({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('pines-card__description', className)} {...rest} />;
}
