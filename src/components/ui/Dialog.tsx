import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  originElement?: HTMLElement | null;
  labelledBy: string;
  panelClassName?: string;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

function applyGenieVector(panel: HTMLElement, origin: HTMLElement | null) {
  const vw = window.innerWidth || 1024;
  const vh = window.innerHeight || 768;

  let dx = 0;
  let dy = 24;

  if (origin && document.contains(origin)) {
    const rect = origin.getBoundingClientRect();
    const visible =
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > -80 &&
      rect.top < vh + 80 &&
      rect.right > -80 &&
      rect.left < vw + 80;

    if (visible) {
      const targetX = rect.left + rect.width / 2;
      const targetY = rect.top + rect.height / 2;
      const maxDx = vw * 0.46;
      const maxDy = vh * 0.46;
      dx = Math.max(-maxDx, Math.min(maxDx, targetX - vw / 2));
      dy = Math.max(-maxDy, Math.min(maxDy, targetY - vh / 2));
    }
  }

  const skewDeg = Math.max(-8, Math.min(8, (dx / Math.max(vw, 320)) * -14));

  panel.style.setProperty("--genie-x", `${dx.toFixed(1)}px`);
  panel.style.setProperty("--genie-y", `${dy.toFixed(1)}px`);
  panel.style.setProperty("--genie-mid-x", `${(dx * 0.36).toFixed(1)}px`);
  panel.style.setProperty("--genie-mid-y", `${(dy * 0.44).toFixed(1)}px`);
  panel.style.setProperty("--genie-skew", `${skewDeg.toFixed(2)}deg`);
}

export function Dialog({
  open,
  onClose,
  originElement,
  labelledBy,
  panelClassName,
  children,
}: DialogProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const lastOriginRef = useRef<HTMLElement | null>(null);
  const hasOpenedRef = useRef(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.inert = !open;
    }
  }, [open]);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    if (open) {
      hasOpenedRef.current = true;
      overlay.dataset.hasOpened = "true";
      const origin =
        originElement ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      lastOriginRef.current = origin;
      applyGenieVector(panel, origin);
    } else if (hasOpenedRef.current) {
      applyGenieVector(panel, lastOriginRef.current ?? originElement ?? null);
    } else {
      return;
    }

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    panel.dataset.animating = "true";
    const clearAnimating = () => {
      delete panel.dataset.animating;
    };

    const handleEnd = (event: AnimationEvent) => {
      if (event.target === panel) clearAnimating();
    };

    panel.addEventListener("animationend", handleEnd);
    const timer = window.setTimeout(clearAnimating, open ? 420 : 320);

    return () => {
      panel.removeEventListener("animationend", handleEnd);
      window.clearTimeout(timer);
    };
  }, [open, originElement]);

  useEffect(() => {
    if (!open) return;
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    triggerRef.current =
      originElement ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFirst = () => {
      const preferred = panel.querySelector<HTMLElement>("[data-autofocus]");
      const first = panel.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      const target = preferred ?? first ?? panel;
      target.focus({ preventScroll: true });
    };
    const frame = window.requestAnimationFrame(focusFirst);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) => element.getClientRects().length > 0,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault();
          last.focus({ preventScroll: true });
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;

      const trigger = triggerRef.current;
      triggerRef.current = null;
      if (trigger && document.contains(trigger)) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [open, originElement]);

  return createPortal(
    <div
      ref={overlayRef}
      className="dialog-overlay"
      data-state={open ? "open" : "closed"}
      aria-hidden={!open}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCloseRef.current();
        }
      }}
    >
      <div
        ref={panelRef}
        className={`dialog-panel${panelClassName ? ` ${panelClassName}` : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
