import { useEffect, useRef } from "react";

/**
 * Tarikan magnetik mikro (±maxPx) mengikuti kursor pada perangkat desktop
 * (pointer fine) tanpa memicu re-render React. Otomatis nonaktif pada
 * perangkat sentuh dan prefers-reduced-motion.
 */
export function useMagnetic<T extends HTMLElement>(maxPx = 3.5) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const element = ref.current;
    if (!element) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const x = Math.max(-1, Math.min(1, relX)) * maxPx;
      const y = Math.max(-1, Math.min(1, relY)) * maxPx;
      element.style.setProperty("--mag-x", `${x.toFixed(2)}px`);
      element.style.setProperty("--mag-y", `${y.toFixed(2)}px`);
    };

    const reset = () => {
      element.style.setProperty("--mag-x", "0px");
      element.style.setProperty("--mag-y", "0px");
    };

    element.addEventListener("pointermove", handleMove, { passive: true });
    element.addEventListener("pointerleave", reset, { passive: true });
    element.addEventListener("pointercancel", reset, { passive: true });

    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("pointercancel", reset);
      reset();
    };
  }, [maxPx]);

  return ref;
}
