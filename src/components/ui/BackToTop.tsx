import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useMagnetic } from "../../hooks/useMagnetic";

const SHOW_AFTER_PX = 400;

export function BackToTop() {
  const [pastThreshold, setPastThreshold] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  const magneticRef = useMagnetic<HTMLButtonElement>(3.5);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const shouldShow = window.scrollY > SHOW_AFTER_PX;
      setPastThreshold((previous) => (previous === shouldShow ? previous : shouldShow));
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  useEffect(() => {
    const target = document.getElementById("terima-kasih");
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setNearEnd(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const visible = pastThreshold && !nearEnd;

  const handleClick = () => {
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      ref={magneticRef}
      type="button"
      className="back-to-top"
      data-visible={visible}
      onClick={handleClick}
      tabIndex={visible ? 0 : -1}
      inert={!visible}
      aria-label="Kembali ke atas"
    >
      <ArrowUp size={20} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
