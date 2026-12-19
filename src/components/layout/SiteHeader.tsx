import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../../data/navigation";
import type { ResolvedTheme, ThemeMode } from "../../hooks/useTheme";
import { ThemeToggle } from "./ThemeToggle";

interface SiteHeaderProps {
  activeSection: string;
  themeMode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  onThemeChange: (mode: ThemeMode) => void;
  onOpenLivePreview: () => void;
}

/**
 * Header baris kotak 56px: logo + nama web di kiri; di kanan berurutan
 * nav (>=900px), toggle tema, tombol Live Preview, dan menu mobile.
 * Panel menu mobile + scrim dirender sebagai sibling dari <header> agar
 * backdrop-filter pada panel tidak terisolasi oleh backdrop root header.
 */
export function SiteHeader({
  activeSection,
  themeMode,
  resolvedTheme,
  onThemeChange,
  onOpenLivePreview,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const themeCellRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const hasToggledRef = useRef(false);

  // Garis progres baca 2px di tepi bawah header (tinggi scroll di-cache agar bebas reflow saat scroll).
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    let frame = 0;
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const update = () => {
      frame = 0;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(document.documentElement);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Tutup otomatis saat viewport membesar melewati breakpoint desktop (900px).
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(min-width: 900px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  // Pastikan panel tertutup tidak bisa difokus atau dibaca screen reader.
  useEffect(() => {
    const panel = panelRef.current;
    if (panel) {
      panel.inert = !menuOpen;
    }
  }, [menuOpen]);

  // Terapkan will-change hanya selama animasi buka/tutup berlangsung (bukan saat mount awal).
  useEffect(() => {
    if (!hasToggledRef.current) {
      hasToggledRef.current = true;
      return;
    }
    const panel = panelRef.current;
    const scrim = scrimRef.current;
    if (!panel) return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    panel.dataset.animating = "true";
    if (scrim) scrim.dataset.animating = "true";

    const clearAnimating = () => {
      delete panel.dataset.animating;
      if (scrim) delete scrim.dataset.animating;
    };

    const handleTransitionEnd = (event: TransitionEvent) => {
      if (
        event.target === panel &&
        (event.propertyName === "opacity" || event.propertyName === "transform")
      ) {
        clearAnimating();
      }
    };

    panel.addEventListener("transitionend", handleTransitionEnd);
    const fallbackTimer = window.setTimeout(clearAnimating, 360);

    return () => {
      panel.removeEventListener("transitionend", handleTransitionEnd);
      window.clearTimeout(fallbackTimer);
    };
  }, [menuOpen]);

  // Tutup saat klik/ketuk di luar panel (pointerdown) atau tekan Escape.
  useEffect(() => {
    if (!menuOpen) return;

    let suppressTimer = 0;
    let suppressClickActive = false;

    const cleanupClickSuppression = () => {
      if (!suppressClickActive) return;
      suppressClickActive = false;
      window.clearTimeout(suppressTimer);
      document.removeEventListener("click", swallowFollowUpClick, true);
      window.removeEventListener("pointerup", scheduleSuppressionRelease, true);
      window.removeEventListener("pointercancel", scheduleSuppressionRelease, true);
    };

    const swallowFollowUpClick = (clickEvent: MouseEvent) => {
      clickEvent.preventDefault();
      clickEvent.stopPropagation();
      cleanupClickSuppression();
    };

    const scheduleSuppressionRelease = () => {
      window.clearTimeout(suppressTimer);
      suppressTimer = window.setTimeout(cleanupClickSuppression, 80);
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if (menuButtonRef.current?.contains(target)) return;
      if (themeCellRef.current?.contains(target)) return;

      // Jika ketukan jatuh di scrim (area konten), cegah klik lanjutan memicu
      // elemen di bawah scrim (mis. tombol Hero) saat scrim langsung tertutup.
      if (scrimRef.current?.contains(target)) {
        suppressClickActive = true;
        document.addEventListener("click", swallowFollowUpClick, true);
        window.addEventListener("pointerup", scheduleSuppressionRelease, true);
        window.addEventListener("pointercancel", scheduleSuppressionRelease, true);
        suppressTimer = window.setTimeout(cleanupClickSuppression, 1500);
      }

      setMenuOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a
            href="#top"
            className="wordmark header-cell"
            aria-label="Perpustakaan Kampus — Kelompok 04, kembali ke atas"
          >
            <img
              className="wordmark__icon wordmark__icon--light"
              src="/icon-light.webp"
              alt=""
              width={32}
              height={32}
              decoding="async"
            />
            <img
              className="wordmark__icon wordmark__icon--dark"
              src="/icon-dark.webp"
              alt=""
              width={32}
              height={32}
              decoding="async"
            />
            <span className="wordmark__text">PERPUSTAKAAN KAMPUS</span>
          </a>

          <div className="header-spacer" aria-hidden="true" />

          <nav aria-label="Navigasi utama" className="desktop-nav header-cell">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-link"
                aria-current={activeSection === item.id ? "true" : undefined}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div ref={themeCellRef} className="header-cell header-cell--toggle">
            <ThemeToggle mode={themeMode} resolved={resolvedTheme} onChange={onThemeChange} />
          </div>

          <button type="button" className="header-live" onClick={onOpenLivePreview}>
            Live Preview
          </button>

          <div className="header-cell header-cell--menu">
            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="menu-toggle__icons" aria-hidden="true">
                <span className="menu-toggle__icon menu-toggle__icon--menu">
                  <Menu size={20} strokeWidth={1.75} />
                </span>
                <span className="menu-toggle__icon menu-toggle__icon--close">
                  <X size={20} strokeWidth={1.75} />
                </span>
              </span>
            </button>
          </div>
        </div>
        <div ref={progressRef} className="reading-progress" aria-hidden="true" />
      </header>

      <div
        ref={scrimRef}
        className="mobile-nav-scrim"
        data-state={menuOpen ? "open" : "closed"}
        aria-hidden="true"
      />

      <nav
        ref={panelRef}
        id="mobile-nav"
        aria-label="Navigasi utama"
        className="mobile-nav-panel"
        data-state={menuOpen ? "open" : "closed"}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-nav-list">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.id} className="mobile-nav-item">
              <a
                href={`#${item.id}`}
                className="mobile-nav-link"
                style={{ "--i": index } as CSSProperties}
                aria-current={activeSection === item.id ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-nav-link__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
