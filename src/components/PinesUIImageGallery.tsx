import { useCallback, useEffect, useState, type HTMLAttributes } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import { useMountTransition } from '../internal/useMountTransition';
import './PinesUIImageGallery.scss';

export interface GalleryImage {
  src: string;
  alt?: string;
}

export interface ImageGalleryProps extends HTMLAttributes<HTMLDivElement> {
  images: GalleryImage[];
  /** Grid columns on large screens (2 columns below the breakpoint). */
  columns?: number;
}

export function ImageGallery({ images, columns = 5, className, ...rest }: ImageGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const { mounted, stage } = useMountTransition(open, 300);
  // keep the last shown image during the close transition
  const [shownIndex, setShownIndex] = useState(0);

  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (index !== null) setShownIndex(index);
  }, [index]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keyup', handler);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keyup', handler);
    };
  }, [open, next, prev]);

  const active = images[shownIndex];

  return (
    <div className={cx('pines-gallery', className)} {...rest}>
      <ul
        className="pines-gallery__grid"
        style={{ ['--pines-gallery-columns' as string]: columns }}
      >
        {images.map((image, i) => (
          <li key={i}>
            <img
              src={image.src}
              alt={image.alt ?? ''}
              className="pines-gallery__thumb"
              onClick={() => setIndex(i)}
            />
          </li>
        ))}
      </ul>
      {mounted &&
        createPortal(
          <div
            className={cx('pines-gallery__lightbox', `pines-gallery__lightbox--${stage}`)}
            onClick={() => setIndex(null)}
          >
            <div className="pines-gallery__stage">
              <button
                type="button"
                aria-label="Previous image"
                className="pines-gallery__arrow pines-gallery__arrow--prev"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              {active && (
                <img className="pines-gallery__full" src={active.src} alt={active.alt ?? ''} />
              )}
              <button
                type="button"
                aria-label="Next image"
                className="pines-gallery__arrow pines-gallery__arrow--next"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
