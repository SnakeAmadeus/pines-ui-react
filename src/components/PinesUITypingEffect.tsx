import { useEffect, useState, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUITypingEffect.scss';

export interface TypingEffectProps extends HTMLAttributes<HTMLDivElement> {
  /** The strings to type out, one after another, on a loop. */
  texts: string[];
  /** Milliseconds per character. */
  typeSpeed?: number;
  /** Cursor blink interval in ms. */
  cursorSpeed?: number;
  /** Pause after a string is fully typed. */
  pauseEnd?: number;
  /** Pause before the next string starts. */
  pauseStart?: number;
}

/**
 * Types out a rotating list of strings with a blinking cursor.
 *
 * @example
 * ```tsx
 * <TypingEffect
 *   texts={['Alpine JS is Amazing', 'It is Truly Awesome!']}
 *   typeSpeed={110}
 *   pauseEnd={1500}
 * />
 * ```
 */
export function TypingEffect({
  texts,
  typeSpeed = 110,
  cursorSpeed = 550,
  pauseEnd = 1500,
  pauseStart = 20,
  className,
  ...rest
}: TypingEffectProps) {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setCursorOn((on) => !on), cursorSpeed);
    return () => clearInterval(interval);
  }, [cursorSpeed]);

  useEffect(() => {
    if (texts.length === 0) return;
    const current = texts[textIndex % texts.length];
    let delay = typeSpeed;

    if (direction === 'forward' && charIndex > current.length) delay = pauseEnd;
    if (direction === 'backward' && charIndex === 0) delay = pauseStart;

    const timer = setTimeout(() => {
      if (direction === 'forward') {
        if (charIndex > current.length) {
          setDirection('backward');
        } else {
          setCharIndex(charIndex + 1);
        }
      } else {
        if (charIndex === 0) {
          setDirection('forward');
          setTextIndex((textIndex + 1) % texts.length);
        } else {
          setCharIndex(charIndex - 1);
        }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIndex, direction, textIndex, texts, typeSpeed, pauseEnd, pauseStart]);

  const text = texts.length ? texts[textIndex % texts.length].substring(0, charIndex) : '';

  return (
    <div className={cx('pines-typing', className)} {...rest}>
      <div className="pines-typing__inner">
        <p className="pines-typing__text">{text}</p>
        <span className={cx('pines-typing__cursor', !cursorOn && 'pines-typing__cursor--hidden')} />
      </div>
    </div>
  );
}
