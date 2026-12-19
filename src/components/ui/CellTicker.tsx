import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface TickerItem {
  label: string;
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

const BASE_SPEED = 55;
const MAX_REPS = 6;

/**
 * Marquee satu lane mengikuti konsep Cell Ticker dengan token situs ini:
 * kecepatan dan arah mengikuti scroll (pegas kemiringan halus), sel di tengah
 * mendapat sorotan kurung + gulir huruf, dan marquee melambat saat disentuh.
 *
 * Optimasi performa: jumlah set pengulangan dihitung dari lebar container,
 * loop rAF hanya berjalan saat ticker terlihat di viewport
 * (IntersectionObserver), dan transform/progress hanya ditulis untuk sel
 * yang sedang terlihat. Konten diduplikasi untuk loop mulus sehingga
 * disembunyikan dari AT (pemanggil menyediakan ringkasan sr-only).
 */
export function CellTicker({ items }: CellTickerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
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

    const setHold = (value: number) => {
      lane.holdTarget = value;
    };
    const point = (event: PointerEvent) => {
      setHold(0.8);
      const rect = laneElement.getBoundingClientRect();
      laneElement.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    };
    const off = () => {
      setHold(0);
      laneElement.style.setProperty("--mx", "-300px");
    };
    laneElement.addEventListener("pointermove", point);
    laneElement.addEventListener("pointerdown", point);
    laneElement.addEventListener("pointerleave", off);
    laneElement.addEventListener("pointerup", off);
    laneElement.addEventListener("pointercancel", off);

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

    const tick = (now: number) => {
      const dt = Math.max(Math.min(now - last, 50) / 1000, 0.001);
      last = now;

      velocity += ((window.scrollY - lastY) / dt - velocity) * (1 - Math.exp(-dt * 7));
      lastY = window.scrollY;
      if (Math.abs(velocity) > 40) direction = velocity > 0 ? -1 : 1;
      ease += (direction - ease) * (1 - Math.exp(-dt * 3));
      skewVelocity +=
        ((12 * Math.tanh(velocity / 900) - skew) * 28 - skewVelocity * 3.6) * dt;
      skew += skewVelocity * dt;
      amplitude += (Math.tanh(Math.abs(velocity) / 650) - amplitude) * (1 - Math.exp(-dt * 1.6));
      phase += dt * 3;
      const boost = 1 + amplitude * 2;

      if (lane.w) {
        lane.hold += (lane.holdTarget - lane.hold) * Math.min(1, dt * 5);
        lane.x += BASE_SPEED * boost * ease * (1 - lane.hold) * dt;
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

          cell.el.style.setProperty(
            "--p",
            Math.max(0, Math.min(1, (width - start) / (width + cell.width))).toFixed(3),
          );
          if (amplitude > 0.02) {
            cell.el.style.transform =
              `translateY(${(Math.sin(phase - center / 130) * 10 * amplitude).toFixed(2)}px) ` +
              `rotate(${(Math.cos(phase - center / 130) * 4 * amplitude).toFixed(2)}deg)`;
            cell.transformed = true;
          } else if (cell.transformed) {
            cell.el.style.transform = "";
            cell.transformed = false;
          }
        }
      }

      if (visible) {
        frame = window.requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const start = () => {
      if (frame !== 0) return;
      last = performance.now();
      lastY = window.scrollY;
      frame = window.requestAnimationFrame(tick);
    };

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
      window.removeEventListener("resize", handleResize);
      laneElement.removeEventListener("pointermove", point);
      laneElement.removeEventListener("pointerdown", point);
      laneElement.removeEventListener("pointerleave", off);
      laneElement.removeEventListener("pointerup", off);
      laneElement.removeEventListener("pointercancel", off);
    };
  }, [items.length, reps]);

  const sets = Array.from({ length: reps * 2 }, (_, setIndex) => (
    <div key={setIndex} className="ticker-set" aria-hidden="true">
      {items.map((item, index) => {
        const globalIndex = setIndex * items.length + index;
        return (
          <div
            key={`${setIndex}-${index}`}
            className="ticker-cell"
            style={
              {
                "--n": globalIndex,
                animationDelay: `${(globalIndex % 12) * 50}ms`,
              } as CSSProperties
            }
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
