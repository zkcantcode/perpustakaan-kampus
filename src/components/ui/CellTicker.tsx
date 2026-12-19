import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface TickerItem {
  label: string;
  href?: string;
  icon: ReactNode;
}

interface CellTickerProps {
  items: readonly TickerItem[];
}

interface CellState {
  el: HTMLElement;
  left: number;
  width: number;
  on: boolean;
  transformed: boolean;
  progress: number;
}

interface LaneState {
  element: HTMLElement;
  track: HTMLElement;
  x: number;
  w: number;
  hold: number;
  holdTarget: number;
  cells: CellState[];
}

const BASE_SPEED = 56;
const MAX_REPS = 6;

/**
 * Marquee satu lane bergaya Swiss Cell Ticker:
 * - Kecepatan & arah bereaksi terhadap scroll (pegas kemiringan halus).
 * - Mendukung drag/scrub langsung (mouse & sentuhan horizontal) dengan momentum inersia.
 * - Sel di tengah / di-hover mendapat kurung sudut aksen, color-roll per huruf,
 *   dan klik singkat pada sel menggulir ke section terkait.
 * - Loop rAF hanya berjalan saat terlihat di viewport (IntersectionObserver).
 * - Pada prefers-reduced-motion: tampil statis satu baris rapi tanpa gerak.
 */
export function CellTicker({ items }: CellTickerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const draggedDistanceRef = useRef(0);
  const [reps, setReps] = useState(2);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const laneElement = root.querySelector<HTMLElement>("[data-ticker-lane]");
    const track = laneElement?.querySelector<HTMLElement>("[data-ticker-track]");
    if (!laneElement || !track) return;

    const lane: LaneState = {
      element: laneElement,
      track,
      x: 0,
      w: 0,
      hold: 0,
      holdTarget: 0,
      cells: [],
    };

    const measure = () => {
      const cells = Array.from(
        track.querySelectorAll<HTMLElement>(".ticker-cell"),
      ).map((el) => ({
        el,
        left: el.offsetLeft,
        width: el.offsetWidth,
        on: false,
        transformed: false,
        progress: -1,
      }));
      lane.cells = cells;
      const setWidth = cells
        .slice(0, items.length)
        .reduce((sum, cell) => sum + cell.width, 0);
      lane.w = setWidth * reps;
      if (setWidth > 0) {
        const needed = Math.min(
          MAX_REPS,
          Math.ceil(laneElement.clientWidth / setWidth) + 1,
        );
        if (needed > reps) setReps(needed);
      }
    };
    measure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => undefined);
    }
    const handleResize = () => measure();
    window.addEventListener("resize", handleResize);

    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let visible = false;
    let last = performance.now();
    let lastY = window.scrollY;
    let velocity = 0;
    let direction = -1;
    let ease = -1;
    let skew = 0;
    let skewVelocity = 0;
    let amplitude = 0;
    let phase = 0;

    // State drag/scrub + inersia horizontal.
    let pointerDown = false;
    let dragging = false;
    let activePointerId = -1;
    let startX = 0;
    let startY = 0;
    let lastDragX = 0;
    let lastDragTime = 0;
    let dragVelocity = 0;

    const updateScanner = (clientX: number) => {
      const rect = laneElement.getBoundingClientRect();
      laneElement.style.setProperty("--mx", `${(clientX - rect.left).toFixed(1)}px`);
    };

    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      lane.holdTarget = 0.88;
      laneElement.dataset.hover = "true";
      updateScanner(event.clientX);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (reduceMotion) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerDown = true;
      dragging = false;
      activePointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      lastDragX = event.clientX;
      lastDragTime = performance.now();
      draggedDistanceRef.current = 0;
      lane.holdTarget = 0.92;
      if (event.pointerType !== "touch") {
        laneElement.dataset.hover = "true";
        updateScanner(event.clientX);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        lane.holdTarget = 0.88;
        laneElement.dataset.hover = "true";
        updateScanner(event.clientX);
      }

      if (!pointerDown || event.pointerId !== activePointerId) return;

      const totalDx = event.clientX - startX;
      const totalDy = event.clientY - startY;

      if (!dragging) {
        if (event.pointerType === "touch") {
          // Biarkan scroll vertikal berjalan alami; aktifkan drag hanya bila horizontal.
          if (Math.abs(totalDy) > Math.abs(totalDx) + 6) {
            pointerDown = false;
            return;
          }
          if (Math.abs(totalDx) < 8) return;
        } else if (Math.abs(totalDx) < 4) {
          return;
        }
        dragging = true;
        laneElement.dataset.dragging = "true";
      }

      const now = performance.now();
      const dx = event.clientX - lastDragX;
      const dtDrag = Math.max((now - lastDragTime) / 1000, 0.008);
      lastDragX = event.clientX;
      lastDragTime = now;
      draggedDistanceRef.current += Math.abs(dx);

      lane.x += dx;
      const instantVel = Math.max(-1400, Math.min(1400, dx / dtDrag));
      dragVelocity = dragVelocity * 0.45 + instantVel * 0.55;
      if (Math.abs(instantVel) > 60) {
        direction = instantVel > 0 ? 1 : -1;
      }
    };

    const endDrag = () => {
      pointerDown = false;
      activePointerId = -1;
      if (dragging) {
        dragging = false;
        delete laneElement.dataset.dragging;
      }
    };

    const handlePointerUp = () => {
      endDrag();
      if (laneElement.dataset.hover !== "true") {
        lane.holdTarget = 0;
      } else {
        lane.holdTarget = 0.88;
      }
    };

    const handlePointerLeave = () => {
      endDrag();
      lane.holdTarget = 0;
      delete laneElement.dataset.hover;
      laneElement.style.setProperty("--mx", "-300px");
    };

    laneElement.addEventListener("pointerenter", handlePointerEnter, { passive: true });
    laneElement.addEventListener("pointerdown", handlePointerDown, { passive: true });
    laneElement.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    laneElement.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    const tick = (now: number) => {
      const dt = Math.max(Math.min(now - last, 50) / 1000, 0.001);
      last = now;

      velocity += ((window.scrollY - lastY) / dt - velocity) * (1 - Math.exp(-dt * 7));
      lastY = window.scrollY;
      if (!dragging && Math.abs(velocity) > 40) direction = velocity > 0 ? -1 : 1;
      ease += (direction - ease) * (1 - Math.exp(-dt * 3.5));

      const combinedVelocity = dragging ? -dragVelocity * 0.85 : velocity - dragVelocity * 0.45;
      skewVelocity +=
        ((10 * Math.tanh(combinedVelocity / 900) - skew) * 28 - skewVelocity * 4.2) * dt;
      skew += skewVelocity * dt;

      const motionEnergy = Math.max(Math.abs(velocity), Math.abs(dragVelocity) * 0.65);
      amplitude += (Math.tanh(motionEnergy / 680) - amplitude) * (1 - Math.exp(-dt * 1.8));
      phase += dt * 3;
      const boost = 1 + amplitude * 1.85;

      if (lane.w) {
        lane.hold += (lane.holdTarget - lane.hold) * (1 - Math.exp(-dt * 7));
        if (!dragging) {
          dragVelocity *= Math.exp(-dt * 4.2);
          if (Math.abs(dragVelocity) < 2) dragVelocity = 0;
          lane.x += (BASE_SPEED * boost * ease * (1 - lane.hold) + dragVelocity) * dt;
        }
        lane.x = (((lane.x % lane.w) + lane.w) % lane.w) - lane.w;

        const skewPart = Math.abs(skew) > 0.05 ? ` skewX(${skew.toFixed(2)}deg)` : "";
        lane.track.style.transform = `translate3d(${lane.x.toFixed(2)}px, 0, 0)${skewPart}`;

        const width = laneElement.clientWidth;
        const mid = width / 2;
        for (const cell of lane.cells) {
          const start = lane.x + cell.left;
          const center = start + cell.width / 2;
          const inView = center > -cell.width && center < width + cell.width;
          const shouldOn = inView && Math.abs(center - mid) < cell.width / 2;
          if (shouldOn !== cell.on) {
            cell.on = shouldOn;
            cell.el.classList.toggle("on", shouldOn);
          }
          if (!inView) continue;

          const nextProgress = Math.max(
            0,
            Math.min(1, (width - start) / (width + cell.width)),
          );
          if (Math.abs(nextProgress - cell.progress) >= 0.02) {
            cell.progress = nextProgress;
            cell.el.style.setProperty("--p", nextProgress.toFixed(2));
          }
          if (amplitude > 0.03) {
            cell.el.style.transform =
              `translateY(${(Math.sin(phase - center / 130) * 8 * amplitude).toFixed(2)}px) ` +
              `rotate(${(Math.cos(phase - center / 130) * 3.2 * amplitude).toFixed(2)}deg)`;
            cell.transformed = true;
          } else if (cell.transformed) {
            cell.el.style.transform = "";
            cell.transformed = false;
          }
        }
      }

      if (visible && !document.hidden) {
        frame = window.requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const start = () => {
      if (frame !== 0 || document.hidden) return;
      last = performance.now();
      lastY = window.scrollY;
      frame = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (frame !== 0) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
      } else if (visible && !reduceMotion) {
        start();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    let observer: IntersectionObserver | null = null;
    if (!reduceMotion) {
      if (typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(
          (entries) => {
            visible = entries[0]?.isIntersecting ?? false;
            if (visible) {
              start();
            } else {
              window.cancelAnimationFrame(frame);
              frame = 0;
            }
          },
          { threshold: 0 },
        );
        observer.observe(root);
      } else {
        visible = true;
        start();
      }
    }

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      laneElement.removeEventListener("pointerenter", handlePointerEnter);
      laneElement.removeEventListener("pointerdown", handlePointerDown);
      laneElement.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      laneElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [items.length, reps]);

  const handleCellClick = (href?: string) => {
    if (!href || draggedDistanceRef.current >= 6) return;
    const id = href.startsWith("#") ? href.slice(1) : href;
    const target = document.getElementById(id);
    if (!target) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const sets = Array.from({ length: reps * 2 }, (_, setIndex) => (
    <div key={setIndex} className="ticker-set" aria-hidden="true">
      {items.map((item, index) => {
        const globalIndex = setIndex * items.length + index;
        return (
          <div
            key={`${setIndex}-${index}`}
            className={`ticker-cell${item.href ? " ticker-cell--link" : ""}`}
            style={
              {
                "--n": globalIndex,
                animationDelay: `${(globalIndex % 12) * 50}ms`,
              } as CSSProperties
            }
            onClick={() => handleCellClick(item.href)}
          >
            <em>{String(index + 1).padStart(2, "0")}</em>
            <span className="ticker-text">
              {[...item.label].map((char, charIndex) => (
                <i key={charIndex} style={{ "--i": charIndex } as CSSProperties}>
                  {char}
                </i>
              ))}
            </span>
            <span className="ticker-icon">{item.icon}</span>
          </div>
        );
      })}
    </div>
  ));

  return (
    <div ref={rootRef} className="cell-ticker" aria-hidden="true">
      <div className="ticker-lane" data-ticker-lane>
        <div className="ticker-track" data-ticker-track>
          {sets}
        </div>
      </div>
    </div>
  );
}
