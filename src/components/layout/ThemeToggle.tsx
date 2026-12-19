import { Monitor, Moon, Sun } from "lucide-react";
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

export function ThemeToggle({ mode, resolved, onChange }: ThemeToggleProps) {
  const next = NEXT_MODE[mode];
  const Icon = mode === "light" ? Sun : mode === "dark" ? Moon : Monitor;
  const modeKey = mode === "system" ? `system-${resolved}` : mode;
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
