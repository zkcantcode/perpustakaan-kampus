import { useEffect, useRef, useState } from "react";

type SurfaceTone = "dark" | "light";

const INTERACTIVE_SELECTOR =
  'a, button, select, [role="tab"], .logic-token, .ticker-cell--link';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

function parseColor(value: string): [number, number, number, number] | null {
  if (!value || value === "transparent") return null;
  const match = value.match(/[\d.]+/g);
  if (!match || match.length < 3) return null;
  const [r, g, b, a = 1] = match.map(Number);
  return [r, g, b, a];
}

function sampleLuminance(
  x: number,
  y: number,
  directTarget?: Element | null,
): number | null {
  const top = directTarget ?? document.elementFromPoint(x, y);
  if (!top) return null;

  const layers: Array<[number, number, number, number]> = [];
  let node: Element | null = top;

  while (node && node !== document.body && node !== document.documentElement) {
    const computed = window.getComputedStyle(node);
    const parsed = parseColor(computed.backgroundColor);
    if (parsed && parsed[3] > 0) {
      layers.push(parsed);
      if (parsed[3] >= 0.98) break;
    }
    node = node.parentElement;
  }

  const bodyParsed = parseColor(window.getComputedStyle(document.body).backgroundColor);
  let composited: [number, number, number] = bodyParsed
    ? [bodyParsed[0], bodyParsed[1], bodyParsed[2]]
    : [11, 16, 32];

  for (let i = layers.length - 1; i >= 0; i -= 1) {
    const [r, g, b, a] = layers[i];
    composited = [
      r * a + composited[0] * (1 - a),
      g * a + composited[1] * (1 - a),
      b * a + composited[2] * (1 - a),
    ];
  }

  const linear = (channel: number) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };

  return (
    0.2126 * linear(composited[0]) +
    0.7152 * linear(composited[1]) +
    0.0722 * linear(composited[2])
  );
}

export function CursorEffect() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [finePointer] = useState<boolean>(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    if (!fineQuery.matches && !coarseQuery.matches) return;

    const isFine = fineQuery.matches;
    if (isFine) {
      document.body.classList.add("has-cursor-effect");
    }

    const layer = layerRef.current;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let dotX = targetX;
    let dotY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let scale = 1;
    let scaleTarget = 1;
    let dotScale = 1;
    let dotScaleTarget = 1;
    let stretch = 0;
    let angle = 0;
    let visible = false;
    let hoveringInteractive = false;
    let hoveringText = false;
    let pressing = false;
    let needsSample = false;
    let lastSampleAt = 0;
    let lastFrameAt = performance.now();
    let frame = 0;

    const applySurface = (next: SurfaceTone) => {
      if (layer && layer.dataset.surface !== next) {
        layer.dataset.surface = next;
      }
    };

    applySurface(document.documentElement.dataset.theme === "light" ? "light" : "dark");

    const syncSurfaceAt = (
      x: number,
      y: number,
      directTarget?: Element | null,
    ): SurfaceTone => {
      const luminance = sampleLuminance(x, y, directTarget);
      if (luminance !== null) {
        const next: SurfaceTone = luminance < 0.38 ? "dark" : "light";
        applySurface(next);
        return next;
      }
      const fallback: SurfaceTone =
        document.documentElement.dataset.theme === "light" ? "light" : "dark";
      applySurface(fallback);
      return fallback;
    };

    let lastTouchRipple: {
      outer: HTMLElement;
      inner: HTMLElement;
      startX: number;
      startY: number;
    } | null = null;

    const spawnBurst = (
      clientX: number,
      clientY: number,
      isTouch: boolean,
      tone: SurfaceTone,
      isInteractive: boolean,
    ) => {
      if (!layer) return;

      const existingRipples = layer.querySelectorAll(".cursor-ripple");
      if (existingRipples.length >= 3) {
        existingRipples[0]?.remove();
      }
      const existingCores = layer.querySelectorAll(".cursor-ripple-core");
      if (existingCores.length >= 3) {
        existingCores[0]?.remove();
      }

      const outer = document.createElement("span");
      outer.className = isTouch
        ? "cursor-ripple cursor-ripple--touch"
        : "cursor-ripple cursor-ripple--click";
      outer.dataset.surface = tone;
      outer.dataset.hit = isInteractive ? "interactive" : "surface";
      outer.style.left = `${clientX}px`;
      outer.style.top = `${clientY}px`;
      layer.appendChild(outer);

      const inner = document.createElement("span");
      inner.className = isTouch
        ? "cursor-ripple-core cursor-ripple-core--touch"
        : "cursor-ripple-core";
      inner.dataset.surface = tone;
      inner.dataset.hit = isInteractive ? "interactive" : "surface";
      inner.style.left = `${clientX}px`;
      inner.style.top = `${clientY}px`;
      layer.appendChild(inner);

      if (isTouch) {
        lastTouchRipple = { outer, inner, startX: clientX, startY: clientY };
      }

      window.setTimeout(
        () => {
          outer.remove();
          inner.remove();
          if (lastTouchRipple?.outer === outer) {
            lastTouchRipple = null;
          }
        },
        isTouch ? 360 : 440,
      );
    };

    const updateTargets = () => {
      if (hoveringText) {
        scaleTarget = 0.6;
        dotScaleTarget = 0;
      } else if (pressing) {
        scaleTarget = 0.78;
        dotScaleTarget = 0.72;
      } else if (hoveringInteractive) {
        scaleTarget = 1.46;
        dotScaleTarget = 0.55;
      } else {
        scaleTarget = 1;
        dotScaleTarget = 1;
      }
    };

    const ensureLoop = () => {
      if (!isFine || frame !== 0) return;
      lastFrameAt = performance.now();
      frame = window.requestAnimationFrame(loop);
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      needsSample = true;
      if (!visible) {
        visible = true;
        dotX = ringX = targetX;
        dotY = ringY = targetY;
        layer?.classList.add("is-visible");
        syncSurfaceAt(targetX, targetY);
      }
      ensureLoop();
    };

    const handleOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = event.target as Element | null;
      const hitText = Boolean(target?.closest?.(TEXT_INPUT_SELECTOR));
      const hitInteractive = !hitText && Boolean(target?.closest?.(INTERACTIVE_SELECTOR));
      if (hitInteractive !== hoveringInteractive || hitText !== hoveringText) {
        hoveringInteractive = hitInteractive;
        hoveringText = hitText;
        if (layer) {
          layer.dataset.active = String(hitInteractive);
          layer.dataset.text = String(hitText);
        }
        updateTargets();
        needsSample = true;
        ensureLoop();
      }
    };

    const handleTouchMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || !lastTouchRipple) return;
      const dist = Math.hypot(
        event.clientX - lastTouchRipple.startX,
        event.clientY - lastTouchRipple.startY,
      );
      if (dist > 8) {
        lastTouchRipple.outer.classList.add("cursor-ripple--muted");
        lastTouchRipple.inner.classList.add("cursor-ripple--muted");
        lastTouchRipple = null;
      }
    };

    const handleDown = (event: PointerEvent) => {
      const isTouch = event.pointerType === "touch";
      const target = event.target instanceof Element ? event.target : null;
      const isInteractive = Boolean(target?.closest?.(INTERACTIVE_SELECTOR));
      const tone = syncSurfaceAt(
        event.clientX,
        event.clientY,
        isTouch ? target : undefined,
      );
      spawnBurst(event.clientX, event.clientY, isTouch, tone, isInteractive);
      if (!isTouch) {
        pressing = true;
        if (layer) layer.dataset.pressing = "true";
        updateTargets();
        needsSample = true;
        ensureLoop();
      }
    };

    const handleUp = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pressing = false;
      if (layer) layer.dataset.pressing = "false";
      updateTargets();
      needsSample = true;
      ensureLoop();
    };

    const handleLeave = () => {
      visible = false;
      pressing = false;
      if (layer) {
        layer.classList.remove("is-visible");
        layer.dataset.pressing = "false";
      }
    };

    const themeObserver = new MutationObserver(() => {
      if (visible) {
        syncSurfaceAt(targetX, targetY);
      } else {
        applySurface(document.documentElement.dataset.theme === "light" ? "light" : "dark");
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const loop = (now: number) => {
      const dt = Math.min(Math.max((now - lastFrameAt) / 1000, 0.001), 0.05);
      lastFrameAt = now;

      if (visible && dotRef.current && (needsSample || now - lastSampleAt > 75)) {
        lastSampleAt = now;
        needsSample = false;
        syncSurfaceAt(targetX, targetY);
      }

      // Exponential smoothing agar kecepatan identik di 60Hz, 120Hz, maupun 144Hz.
      const dotFollow = 1 - Math.exp(-dt * 44);
      const ringFollow = 1 - Math.exp(-dt * 15);
      const scaleFollow = 1 - Math.exp(-dt * 16);

      const prevRingX = ringX;
      const prevRingY = ringY;

      dotX += (targetX - dotX) * dotFollow;
      dotY += (targetY - dotY) * dotFollow;
      ringX += (targetX - ringX) * ringFollow;
      ringY += (targetY - ringY) * ringFollow;
      scale += (scaleTarget - scale) * scaleFollow;
      dotScale += (dotScaleTarget - dotScale) * scaleFollow;

      const dx = ringX - prevRingX;
      const dy = ringY - prevRingY;
      const speed = Math.hypot(dx, dy) / dt;
      const targetStretch =
        hoveringInteractive || hoveringText || pressing
          ? 0
          : Math.min(0.22, speed / 4200);
      stretch += (targetStretch - stretch) * (1 - Math.exp(-dt * 14));
      if (speed > 25 && targetStretch > 0.006) {
        angle = Math.atan2(dy, dx);
      }

      const dot = dotRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${dotScale.toFixed(3)})`;
      }

      const ring = ringRef.current;
      if (ring) {
        const sx = scale * (1 + stretch);
        const sy = scale * (1 - stretch * 0.45);
        const rot = stretch > 0.005 ? ` rotate(${angle.toFixed(3)}rad)` : "";
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)${rot} scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      }

      const settled =
        Math.hypot(targetX - ringX, targetY - ringY) < 0.08 &&
        Math.hypot(targetX - dotX, targetY - dotY) < 0.08 &&
        Math.abs(scaleTarget - scale) < 0.003 &&
        Math.abs(dotScaleTarget - dotScale) < 0.003 &&
        stretch < 0.003;

      if (visible && !settled) {
        frame = window.requestAnimationFrame(loop);
      } else {
        frame = 0;
      }
    };

    if (isFine) {
      window.addEventListener("pointermove", handleMove, { passive: true });
      window.addEventListener("pointerover", handleOver, { passive: true });
      window.addEventListener("pointerup", handleUp, { passive: true });
      document.addEventListener("pointerleave", handleLeave);
    }
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointermove", handleTouchMove, { passive: true });

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointermove", handleTouchMove);
      window.removeEventListener("pointerover", handleOver);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("pointerleave", handleLeave);
      document.body.classList.remove("has-cursor-effect");
    };
  }, []);

  if (finePointer) {
    return (
      <div
        ref={layerRef}
        className="cursor-layer"
        data-surface="dark"
        data-active="false"
        data-pressing="false"
        data-text="false"
        aria-hidden="true"
      >
        <span ref={ringRef} className="cursor-ring" />
        <span ref={dotRef} className="cursor-dot" />
      </div>
    );
  }

  return (
    <div
      ref={layerRef}
      className="cursor-layer"
      data-surface="dark"
      data-active="false"
      data-pressing="false"
      aria-hidden="true"
    />
  );
}
