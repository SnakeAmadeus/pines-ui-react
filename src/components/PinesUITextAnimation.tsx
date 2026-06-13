import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
  type Ref,
} from 'react';
import { cx } from '../internal/cx';
import './PinesUITextAnimation.scss';

const GSAP_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.5/gsap.min.js';

declare global {
  interface Window {
    gsap?: any;
  }
}

let gsapPromise: Promise<any> | null = null;

/** The official addScriptToHead: load GSAP from the CDN once, shared. */
function loadGsap(): Promise<any> {
  if (typeof window !== 'undefined' && window.gsap) return Promise.resolve(window.gsap);
  if (gsapPromise) return gsapPromise;
  gsapPromise = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = GSAP_CDN;
    script.onload = () => resolve(window.gsap);
    script.onerror = () => resolve(null); // fall back to showing the text un-animated
    document.head.appendChild(script);
  });
  return gsapPromise;
}

export type TextAnimationVariant = 'scale' | 'rise' | 'fade';

interface AnimationPreset {
  startingAnimation: Record<string, unknown>;
  endingAnimation: Record<string, unknown>;
}

// per-variant stagger (seconds between characters), used by the CSS fallback
// to mirror the GSAP stagger below when the GSAP CDN isn't loaded
const STAGGER: Record<TextAnimationVariant, number> = {
  scale: 0.07,
  rise: 0.02,
  fade: 0.08,
};

// the official startingAnimation / endingAnimation pairs
const PRESETS: Record<TextAnimationVariant, AnimationPreset> = {
  scale: {
    startingAnimation: { opacity: 0, scale: 4 },
    endingAnimation: { opacity: 1, scale: 1, stagger: 0.07, duration: 1, ease: 'expo.out' },
  },
  rise: {
    startingAnimation: { opacity: 0, y: 50, rotation: '25deg' },
    endingAnimation: { opacity: 1, y: 0, rotation: '0deg', stagger: 0.02, duration: 0.7, ease: 'back' },
  },
  fade: {
    startingAnimation: { opacity: 0 },
    endingAnimation: { opacity: 1, stagger: 0.08, duration: 2.7, ease: 'power4.easeOut' },
  },
};

/** Method exposed through the ref. */
export interface TextAnimationHandle {
  /** Replays the character animation (the official animateText). */
  animateText: () => void;
}

export interface TextAnimationProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> {
  /** The text to animate, character by character. */
  children: string;
  /** One of the named effects: zoom-in 'scale', tumbling 'rise', or 'fade'. */
  variant?: TextAnimationVariant;
  /** Override the per-character starting state (the official startingAnimation). */
  startingAnimation?: Record<string, unknown>;
  /** Override the per-character ending state (the official endingAnimation). */
  endingAnimation?: Record<string, unknown>;
  ref?: Ref<TextAnimationHandle>;
}

/**
 * Animates a heading character-by-character (scale, rise, or fade).
 *
 * @example
 * ```tsx
 * const ref = useRef<TextAnimationHandle>(null);
 *
 * <TextAnimation ref={ref} variant="scale">Pines UI React</TextAnimation>
 * ref.current?.animateText(); // replay
 * ```
 */
export function TextAnimation({
  children,
  variant = 'scale',
  startingAnimation,
  endingAnimation,
  ref,
  className,
  ...rest
}: TextAnimationProps) {
  const elRef = useRef<HTMLHeadingElement>(null);
  const preset = PRESETS[variant];
  // keep the latest from/to/variant reachable without re-running the mount effect
  const fromRef = useRef(startingAnimation ?? preset.startingAnimation);
  const toRef = useRef(endingAnimation ?? preset.endingAnimation);
  const variantRef = useRef(variant);
  fromRef.current = startingAnimation ?? preset.startingAnimation;
  toRef.current = endingAnimation ?? preset.endingAnimation;
  variantRef.current = variant;

  // the official animateText: reveal the heading and tween each character span.
  // When GSAP is loaded we use it (faithful to PinesUI); otherwise we drive the
  // same per-character effect with CSS keyframes so the animation still plays.
  const animateText = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    el.style.visibility = 'visible';
    if (window.gsap?.fromTo) {
      window.gsap.fromTo(el.children, fromRef.current, toRef.current);
      return;
    }
    // CSS fallback: stagger each character via animation-delay, then (re)start
    // the keyframe animation by toggling the playing class with a reflow.
    const stagger = STAGGER[variantRef.current];
    const chars = el.children;
    el.classList.remove('pines-text-animation--playing');
    void el.offsetWidth; // force reflow so the animation restarts on replay
    for (let i = 0; i < chars.length; i++) {
      (chars[i] as HTMLElement).style.animationDelay = `${i * stagger}s`;
    }
    el.classList.add('pines-text-animation--playing');
  }, []);

  useImperativeHandle(ref, () => ({ animateText }), [animateText]);

  useEffect(() => {
    let cancelled = false;
    loadGsap().then(() => {
      if (!cancelled) animateText();
    });
    return () => {
      cancelled = true;
    };
  }, [animateText]);

  // the official splitCharactersIntoSpans: each character is its own
  // inline-block span so it can be tweened individually
  const chars = Array.from(children);

  return (
    <h1
      ref={elRef}
      className={cx('pines-text-animation', `pines-text-animation--${variant}`, className)}
      style={{ visibility: 'hidden' }}
      {...rest}
    >
      {chars.map((ch, i) => (
        <span key={i} className={ch.trim() ? 'pines-text-animation__char' : undefined}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </h1>
  );
}
