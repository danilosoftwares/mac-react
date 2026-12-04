import { useEffect, useRef, useState } from "react";

interface Point {
  x: number;
  y: number;
}

interface DragSession {
  pointerId: number;
  originX: number;
  originY: number;
  startX: number;
  startY: number;
}

const capturePointer = (element: HTMLElement, pointerId: number) => {
  if (typeof element.setPointerCapture !== "function") {
    return;
  }
  try {
    element.setPointerCapture(pointerId);
  } catch {
    return;
  }
};

export const useWindowDrag = (initial: Point) => {
  const posRef = useRef(initial);
  const dragRef = useRef<DragSession | null>(null);
  const [pos, setPos] = useState(initial);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || event.pointerId !== drag.pointerId || event.buttons !== 1) {
        return;
      }
      event.preventDefault();
      const next = {
        x: Math.round(drag.originX + (event.clientX - drag.startX)),
        y: Math.round(drag.originY + (event.clientY - drag.startY)),
      };
      posRef.current = next;
      setPos(next);
    };

    const onUp = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || event.pointerId !== drag.pointerId) {
        return;
      }
      dragRef.current = null;
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0) {
      return;
    }
    const target = event.target as HTMLElement | null;
    if (target?.closest("[data-no-drag]")) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    dragRef.current = {
      pointerId: event.pointerId,
      originX: posRef.current.x,
      originY: posRef.current.y,
      startX: event.clientX,
      startY: event.clientY,
    };
    capturePointer(event.currentTarget, event.pointerId);
  };

  return {
    pos,
    dragHandlers: {
      onPointerDown,
    },
  };
};
