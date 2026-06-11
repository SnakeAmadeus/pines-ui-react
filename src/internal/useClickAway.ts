import { useEffect, type RefObject } from 'react';

/** Calls `onAway` when a pointerdown lands outside of `ref` (Alpine's @click.away). */
export function useClickAway(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  onAway: () => void,
) {
  useEffect(() => {
    if (!active) return;
    const handler = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onAway();
    };
    document.addEventListener('pointerdown', handler);
    return () => document.removeEventListener('pointerdown', handler);
  }, [active, onAway, ref]);
}
