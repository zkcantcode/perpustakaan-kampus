import { useEffect, useState } from "react";
import { Monitor, Moon, Smartphone, Sun } from "lucide-react";
import type { ResolvedTheme, ThemeMode } from "../../hooks/useTheme";

interface ThemeToggleProps {
  mode: ThemeMode;
  resolved: ResolvedTheme;
  onChange: (mode: ThemeMode) => void;
}

const NEXT_MODE: Record<ThemeMode, ThemeMode> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const MODE_LABEL: Record<ThemeMode, string> = {
  system: "ikut sistem",
  light: "terang",
  dark: "gelap",
};

function detectMobileDevice(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const narrowScreen = window.matchMedia("(max-width: 767px)").matches;
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  return coarsePointer || narrowScreen || mobileUa;
}

export function ThemeToggle({ mode, resolved, onChange }: ThemeToggleProps) {
  const [isMobile, setIsMobile] = useState<boolean>(detectMobileDevice);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const coarse = window.matchMedia("(pointer: coarse)");
    const narrow = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(detectMobileDevice());
    coarse.addEventListener("change", sync);
    narrow.addEventListener("change", sync);
    return () => {
      coarse.removeEventListener("change", sync);
      narrow.removeEventListener("change", sync);
    };
  }, []);

  const next = NEXT_MODE[mode];
  const SystemIcon = isMobile ? Smartphone : Monitor;
  const Icon = mode === "light" ? Sun : mode === "dark" ? Moon : SystemIcon;
  const modeKey = mode === "system" ? `system-${isMobile ? "mobile" : "desktop"}-${resolved}` : mode;
  const currentText =
    mode === "system"
      ? `ikut sistem, saat ini ${resolved === "dark" ? "gelap" : "terang"}`
      : MODE_LABEL[mode];

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => onChange(next)}
      aria-label={`Tema ${currentText}. Ganti ke tema ${MODE_LABEL[next]}.`}
      title={`Tema: ${currentText}`}
    >
      <span key={modeKey} className="theme-toggle__icon">
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </button>
  );
}
