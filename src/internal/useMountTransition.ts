import { useEffect, useRef, useState } from 'react';

export type TransitionStage = 'enter' | 'leave';

/**
 * Keeps an element mounted while its leave transition plays, mirroring
 * Alpine's x-show + x-transition behavior.
 *
 * Returns `mounted` (render the element at all) and `stage`:
 * 'enter' right after mount (one frame later, so CSS transitions fire),
 * 'leave' while the close transition is playing.
 */
export function useMountTransition(open: boolean, leaveDuration = 200) {
  const [mounted, setMounted] = useState(open);
  const [stage, setStage] = useState<TransitionStage>(open ? 'enter' : 'leave');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    clearTimeout(timer.current);
    if (open) {
      setMounted(true);
      // double rAF so the element paints in its "from" state first
      const raf = requestAnimationFrame(() =>
        requestAnimationFrame(() => setStage('enter')),
      );
      return () => cancelAnimationFrame(raf);
    }
    setStage('leave');
    timer.current = setTimeout(() => setMounted(false), leaveDuration);
    return () => clearTimeout(timer.current);
  }, [open, leaveDuration]);

  return { mounted, stage };
}
