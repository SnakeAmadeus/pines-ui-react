import { useEffect, useRef, useState, type RefObject } from 'react';

const SUBMENU_OPEN_DELAY = 100; // ms before a hovered row opens its submenu
const SUBMENU_STALL_TIMEOUT = 300; // ms the pointer may rest inside the triangle

// point-in-triangle test via sign checks
function pointInTriangle(
  p: { x: number; y: number },
  a: { x: number; y: number },
  b: { x: number; y: number },
  c: { x: number; y: number },
) {
  const sign = (p1: typeof p, p2: typeof p, p3: typeof p) =>
    (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
  const d1 = sign(p, a, b);
  const d2 = sign(p, b, c);
  const d3 = sign(p, c, a);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}

/**
 * Safe-triangle submenu aiming ("menu aim"): rows open their submenu after a
 * short hover delay; on leaving the row, the submenu stays open while the
 * pointer travels inside the triangle formed by the exit point and the
 * panel's near corners. Exiting the triangle closes it immediately; resting
 * inside it without reaching the panel closes it after a stall timeout.
 */
export function useSubmenuAim(
  wrapperRef: RefObject<HTMLElement | null>,
  positionerRef: RefObject<HTMLElement | null>,
  getSide: () => 'left' | 'right',
) {
  const [open, setOpen] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const cancelGrace = useRef<(() => void) | null>(null);

  const clearGrace = () => {
    cancelGrace.current?.();
    cancelGrace.current = null;
  };

  useEffect(
    () => () => {
      clearTimeout(openTimer.current);
      clearGrace();
    },
    [],
  );

  const handleEnter = () => {
    clearGrace();
    if (open) return;
    clearTimeout(openTimer.current);
    openTimer.current = setTimeout(() => setOpen(true), SUBMENU_OPEN_DELAY);
  };

  const handleLeave = (event: React.MouseEvent) => {
    clearTimeout(openTimer.current);
    if (!open) return;
    const panel = positionerRef.current;
    if (!panel) return setOpen(false);

    const side = getSide();
    const rect = panel.getBoundingClientRect();
    const nearX = side === 'right' ? rect.left : rect.right;
    // nudge the apex away from the panel so the triangle has some width even
    // when the pointer exits right at the row's edge
    const apex = {
      x: event.clientX + (side === 'right' ? -5 : 5),
      y: event.clientY,
    };
    const cornerTop = { x: nearX, y: rect.top - 5 };
    const cornerBottom = { x: nearX, y: rect.bottom + 5 };

    let lastMove = Date.now();

    const close = () => {
      clearGrace();
      setOpen(false);
    };

    const onMove = (ev: PointerEvent) => {
      const target = ev.target as Node;
      // back over the row or onto the panel: grace fulfilled, stay open
      if (wrapperRef.current?.contains(target)) {
        clearGrace();
        return;
      }
      if (!pointInTriangle({ x: ev.clientX, y: ev.clientY }, apex, cornerTop, cornerBottom)) {
        close();
        return;
      }
      lastMove = Date.now();
    };

    // resting inside the triangle without reaching the panel also closes it
    const stallTimer = setInterval(() => {
      if (Date.now() - lastMove > SUBMENU_STALL_TIMEOUT) close();
    }, 100);

    document.addEventListener('pointermove', onMove);
    cancelGrace.current = () => {
      document.removeEventListener('pointermove', onMove);
      clearInterval(stallTimer);
      cancelGrace.current = null;
    };
  };

  return { open, handleEnter, handleLeave };
}
