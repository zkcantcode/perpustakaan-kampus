import { useEffect, useRef, useState } from "react";

/**
 * Efek kursor desktop dan sentuhan mobile.
 * Desktop (pointer presisi): titik kotak kecil mengikuti gerakan langsung,
 * ring kotak mengikuti dengan lag halus dan membesar di atas elemen interaktif.
 * Warna kursor menyesuaikan luminansi permukaan di bawahnya secara real-time:
 * putih di atas latar gelap, hitam di atas latar terang (termasuk saat hover
 * membalik latar tombol), dengan transisi warna halus.
 * Sentuhan: ripple kotak menyebar dari titik sentuh.
 * Mati total pada prefers-reduced-motion.
 */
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

    if (fineQuery.matches) {
      document.body.classList.add("has-cursor-effect");
    }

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
    let pressing = false;
    let hoveringInteractive = false;
    let visible = false;
    let movedSinceSample = true;
    let lastSampleAt = 0;
    let frame = 0;

    const layer = layerRef.current;
    if (layer) {
      layer.dataset.surface =
        document.documentElement.dataset.theme === "light" ? "light" : "dark";
    }
    let darkSurface = document.documentElement.dataset.theme !== "light";

    const parseColor = (value: string): [number, number, number, number] | null => {
      const match = value.match(/[\d.]+/g);
      if (!match || match.length < 3) return null;
      const [r, g, b, a = 1] = match.map(Number);
      return [r, g, b, a];
    };

    // Luminansi relatif permukaan efektif di bawah titik (x, y).
    const sampleLuminance = (x: number, y: number): number | null => {
      const top = document.elementFromPoint(x, y);
      if (!top) return null;
      const layers: Array<[number, number, number, number]> = [];
      let node: Element | null = top;
      while (node && node !== document.body) {
        const parsed = parseColor(window.getComputedStyle(node).backgroundColor);
        if (parsed && parsed[3] > 0) {
          layers.push(parsed);
          if (parsed[3] >= 1) break;
        }
        node = node.parentElement;
      }
      const bodyParsed = parseColor(window.getComputedStyle(document.body).backgroundColor);
      let composited: [number, number, number] = bodyParsed
        ? [bodyParsed[0], bodyParsed[1], bodyParsed[2]]
        : [255, 255, 255];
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
    };

    const spawnRipple = (clientX: number, clientY: number, touch: boolean) => {
      if (!layer) return;
      const ripple = document.createElement("span");
      ripple.className = touch ? "cursor-ripple cursor-ripple--touch" : "cursor-ripple";
      ripple.style.left = `${clientX}px`;
      ripple.style.top = `${clientY}px`;
      ripple.style.borderColor = darkSurface ? "#ffffff" : "#0d0e11";
      layer.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 700);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      movedSinceSample = true;
      if (!visible) {
        visible = true;
        dotX = ringX = targetX;
        dotY = ringY = targetY;
        layer?.classList.add("is-visible");
      }
    };

    const handleOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      // Efek hover hanya untuk tombol, elemen yang bisa diklik, dan input teks.
      // Terminal, kartu, dan area lain tetap memakai kursor normal.
      const hit = Boolean(
        target?.closest?.('a, button, input, textarea, select, [role="tab"]'),
      );
      if (hit !== hoveringInteractive) {
        hoveringInteractive = hit;
        if (layer) layer.dataset.active = String(hit);
        scaleTarget = pressing ? 0.7 : hit ? 1.18 : 1;
        dotScaleTarget = pressing ? 0.7 : hit ? 0.65 : 1;
      }
    };

    const handleDown = (event: PointerEvent) => {
      pressing = true;
      scaleTarget = 0.7;
      dotScaleTarget = 0.7;
      // Warna ripple mengikuti luminansi latar tepat di titik sentuh/klik,
      // sama seperti logika warna kursor desktop.
      const luminance = sampleLuminance(event.clientX, event.clientY);
      if (luminance !== null) {
        darkSurface = luminance < 0.32;
        if (layer) layer.dataset.surface = darkSurface ? "dark" : "light";
      }
      spawnRipple(event.clientX, event.clientY, event.pointerType === "touch");
    };

    const handleUp = () => {
      pressing = false;
      scaleTarget = hoveringInteractive ? 1.18 : 1;
      dotScaleTarget = hoveringInteractive ? 0.65 : 1;
    };

    const handleLeave = () => {
      visible = false;
      layer?.classList.remove("is-visible");
    };

    const loop = () => {
      // Warna kursor mengikuti luminansi permukaan di bawah penunjuk.
      // Sampel diambil saat bergerak dan berkala (80ms) agar perubahan
      // latar saat hover (tanpa gerakan) tetap terdeteksi.
      const now = performance.now();
      if (visible && dotRef.current && (movedSinceSample || now - lastSampleAt > 80)) {
        lastSampleAt = now;
        movedSinceSample = false;
        const luminance = sampleLuminance(targetX, targetY);
        if (luminance !== null && layer) {
          const next = luminance < 0.32 ? "dark" : "light";
          if (layer.dataset.surface !== next) {
            layer.dataset.surface = next;
          }
          darkSurface = next === "dark";
        }
      }

      dotX += (targetX - dotX) * 0.55;
      dotY += (targetY - dotY) * 0.55;
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      scale += (scaleTarget - scale) * 0.2;
      dotScale += (dotScaleTarget - dotScale) * 0.22;

      const dot = dotRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${dotScale.toFixed(3)})`;
      }
      const ring = ringRef.current;
      if (ring) {
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      }
      frame = window.requestAnimationFrame(loop);
    };
    frame = window.requestAnimationFrame(loop);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("pointerleave", handleLeave);
      document.body.classList.remove("has-cursor-effect");
    };
  }, []);

  if (finePointer) {
    return (
      <div ref={layerRef} className="cursor-layer" data-surface="dark" data-active="false" aria-hidden="true">
        <span ref={ringRef} className="cursor-ring" />
        <span ref={dotRef} className="cursor-dot" />
      </div>
    );
  }

  return <div ref={layerRef} className="cursor-layer" data-surface="dark" data-active="false" aria-hidden="true" />;
}
