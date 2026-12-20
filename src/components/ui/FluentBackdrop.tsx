import { useEffect, useState } from "react";

const REVEAL_SELECTOR = [
  ".hero-copy",
  ".section-heading",
  ".flow-tabs",
  ".flow-detail",
  ".flow-step",
  ".rule-group",
  ".concept-row",
  ".project-info",
  ".member-card",
  ".closing-head",
  ".edition-banner",
].join(", ");

interface NavigatorWithPerf extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

function detectLitePerf(): boolean {
  if (typeof window === "undefined") return true;
  if (typeof window.matchMedia === "function") {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    if (window.matchMedia("(pointer: coarse)").matches) return true;
    if (window.matchMedia("(max-width: 899px)").matches) return true;
  }
  const nav = navigator as NavigatorWithPerf;
  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return true;
  return false;
}

export function FluentBackdrop() {
  const [liteMode, setLiteMode] = useState<boolean>(detectLitePerf);

  useEffect(() => {
    const syncPerf = () => {
      const lite = detectLitePerf();
      setLiteMode(lite);
      if (lite) {
        document.documentElement.dataset.perf = "lite";
      } else {
        delete document.documentElement.dataset.perf;
      }
    };

    syncPerf();
    if (typeof window.matchMedia !== "function") return;
    const widthQuery = window.matchMedia("(max-width: 899px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    widthQuery.addEventListener("change", syncPerf);
    motionQuery.addEventListener("change", syncPerf);

    return () => {
      widthQuery.removeEventListener("change", syncPerf);
      motionQuery.removeEventListener("change", syncPerf);
      delete document.documentElement.dataset.perf;
    };
  }, []);

  useEffect(() => {
    if (liteMode) return;
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let activeCard: HTMLElement | null = null;
    let clientX = 0;
    let clientY = 0;

    const update = () => {
      frame = 0;
      if (!activeCard) return;
      const rect = activeCard.getBoundingClientRect();
      activeCard.style.setProperty("--mouse-x", `${(clientX - rect.left).toFixed(1)}px`);
      activeCard.style.setProperty("--mouse-y", `${(clientY - rect.top).toFixed(1)}px`);
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = event.target instanceof Element ? event.target : null;
      const card = target ? target.closest<HTMLElement>(REVEAL_SELECTOR) : null;
      if (!card) {
        activeCard = null;
        return;
      }
      activeCard = card;
      clientX = event.clientX;
      clientY = event.clientY;
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
    };
  }, [liteMode]);

  return (
    <>
      <div className="fluent-backdrop" aria-hidden="true">
        <div className="fluent-orb fluent-orb--1" />
        <div className="fluent-orb fluent-orb--2" />
        <div className="fluent-orb fluent-orb--3" />
        <div className="fluent-dots" />
      </div>
      {!liteMode ? (
        <svg className="fluent-noise" aria-hidden="true">
          <filter id="fluentAcrylicGrain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#fluentAcrylicGrain)" />
        </svg>
      ) : null}
    </>
  );
}
