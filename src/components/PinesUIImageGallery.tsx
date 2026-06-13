import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useState,
  type HTMLAttributes,
  type Ref,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import { useMountTransition } from '../internal/useMountTransition';
import './PinesUIImageGallery.scss';

export interface GalleryImage {
  src: string;
  alt?: string;
}

/** The official gallery methods, callable through a ref. */
export interface ImageGalleryHandle {
  /** Open the lightbox at a 1-based image index (defaults to the current/first image). */
  imageGalleryOpen: (imageIndex?: number) => void;
  imageGalleryClose: () => void;
  imageGalleryNext: () => void;
  imageGalleryPrev: () => void;
}

export interface ImageGalleryProps extends HTMLAttributes<HTMLDivElement> {
  images: GalleryImage[];
  /** Grid columns on large screens (2 columns below the breakpoint). */
  columns?: number;
  /** Controlled lightbox visibility (the official imageGalleryOpened). */
  imageGalleryOpened?: boolean;
  onOpenedChange?: (opened: boolean) => void;
  /**
   * Reports the active image whenever it changes: the 1-based
   * imageGalleryImageIndex (matching the data-index attributes on the
   * thumbnails) and the imageGalleryActiveUrl.
   */
  onActiveImageChange?: (imageGalleryImageIndex: number, imageGalleryActiveUrl: string) => void;
  ref?: Ref<ImageGalleryHandle>;
}

/**
 * A grid of thumbnails with a full-screen lightbox and keyboard navigation.
 *
 * @example
 * ```tsx
 * const galleryRef = useRef<ImageGalleryHandle>(null);
 * const [opened, setOpened] = useState(false);
 *
 * <ImageGallery
 *   ref={galleryRef}
 *   columns={5}
 *   images={[
 *     { src: '/photos/01.jpg', alt: 'Photo 1' },
 *     { src: '/photos/02.jpg', alt: 'Photo 2' },
 *   ]}
 *   imageGalleryOpened={opened}
 *   onOpenedChange={setOpened}
 *   onActiveImageChange={(imageIndex, activeUrl) => …}
 * />
 * ```
 */
export function ImageGallery({
  images,
  columns = 5,
  imageGalleryOpened,
  onOpenedChange,
  onActiveImageChange,
  ref,
  className,
  ...rest
}: ImageGalleryProps) {
  const [internalOpened, setInternalOpened] = useState(false);
  const opened = imageGalleryOpened ?? internalOpened;
  // 0-based internally; reported 1-based like the official data-index
  const [shownIndex, setShownIndex] = useState(0);
  const { mounted, stage } = useMountTransition(opened, 300);

  const setOpened = useCallback(
    (next: boolean) => {
      if (imageGalleryOpened === undefined) setInternalOpened(next);
      onOpenedChange?.(next);
    },
    [imageGalleryOpened, onOpenedChange],
  );

  // report the active image whenever it changes while the lightbox is open
  useEffect(() => {
    if (!opened) return;
    const image = images[shownIndex];
    if (image) onActiveImageChange?.(shownIndex + 1, image.src);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, shownIndex]);

  // the official imageGalleryOpen / Close / Next / Prev — functional updates
  // so rapid successive calls never read a stale index
  const imageGalleryOpen = useCallback(
    (imageIndex?: number) => {
      if (imageIndex !== undefined) setShownIndex(imageIndex - 1);
      setOpened(true);
    },
    [setOpened],
  );
  const imageGalleryClose = useCallback(() => setOpened(false), [setOpened]);
  const imageGalleryNext = useCallback(
    () => setShownIndex((cur) => (cur + 1) % images.length),
    [images.length],
  );
  const imageGalleryPrev = useCallback(
    () => setShownIndex((cur) => (cur - 1 + images.length) % images.length),
    [images.length],
  );

  useImperativeHandle(
    ref,
    () => ({ imageGalleryOpen, imageGalleryClose, imageGalleryNext, imageGalleryPrev }),
    [imageGalleryOpen, imageGalleryClose, imageGalleryNext, imageGalleryPrev],
  );

  useEffect(() => {
    if (!opened) return;
    document.body.style.overflow = 'hidden';
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') imageGalleryClose();
      if (e.key === 'ArrowRight') imageGalleryNext();
      if (e.key === 'ArrowLeft') imageGalleryPrev();
    };
    window.addEventListener('keyup', handler);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keyup', handler);
    };
  }, [opened, imageGalleryClose, imageGalleryNext, imageGalleryPrev]);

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
              data-index={i + 1}
              className="pines-gallery__thumb"
              onClick={() => imageGalleryOpen(i + 1)}
            />
          </li>
        ))}
      </ul>
      {mounted &&
        createPortal(
          <div
            className={cx('pines-gallery__lightbox', `pines-gallery__lightbox--${stage}`)}
            onClick={imageGalleryClose}
          >
            <div className="pines-gallery__stage">
              <button
                type="button"
                aria-label="Previous image"
                className="pines-gallery__arrow pines-gallery__arrow--prev"
                onClick={(e) => {
                  e.stopPropagation();
                  imageGalleryPrev();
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
                  imageGalleryNext();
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
