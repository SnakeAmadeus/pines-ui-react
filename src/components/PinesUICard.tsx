import type { HTMLAttributes, ImgHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUICard.scss';

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-card', className)} {...rest} />;
}

export function CardImage({ className, alt = '', ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <div className="pines-card__image-wrap">
      <img className={cx('pines-card__image', className)} alt={alt} {...rest} />
    </div>
  );
}

export function CardContent({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('pines-card__content', className)} {...rest} />;
}

export function CardTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cx('pines-card__title', className)} {...rest} />;
}

export function CardDescription({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('pines-card__description', className)} {...rest} />;
}
