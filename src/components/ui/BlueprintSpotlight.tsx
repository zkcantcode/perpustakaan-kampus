import { useEffect, useRef, useState } from "react";

function supportsDesktopSpotlight(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Spotlight grid arsitektural tipis yang mengikuti kursor pada desktop
 * (pointer fine) tanpa memicu re-render React. Tidak dirender sama sekali
 * pada perangkat sentuh/mobile dan prefers-reduced-motion.
 */
export function BlueprintSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled] = useState<boolean>(supportsDesktopSpotlight);

  useEffect(() => {
    if (!enabled) return;

    const layer = ref.current;
    if (!layer) return;

    let x = -400;
    let y = -400;
    let dirty = false;
    let visible = false;
    let frame = 0;

    const render = () => {
      frame = 0;
      if (!dirty) return;
      dirty = false;
      layer.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      layer.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      dirty = true;
      if (!visible) {
        visible = true;
        layer.dataset.active = "true";
      }
      if (frame === 0) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const handleLeave = () => {
      visible = false;
      layer.dataset.active = "false";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <div ref={ref} className="blueprint-spotlight" data-active="false" aria-hidden="true" />;
}
