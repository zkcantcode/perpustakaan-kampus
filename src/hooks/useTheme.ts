import { useCallback, useEffect, useLayoutEffect, useState } from "react";

export type ThemeMode = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "perpustakaan-theme";

function systemPrefersDark(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function readStoredMode(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    // localStorage tidak tersedia (mis. mode privat); lanjutkan dengan sistem.
  }
  return "system";
}

function applyThemeToDocument(resolved: ResolvedTheme) {
  document.documentElement.dataset.theme = resolved;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    meta.content = resolved === "dark" ? "#0b0c0e" : "#f1f1ec";
  }
  const favicon = document.getElementById("favicon") as HTMLLinkElement | null;
  if (favicon) {
    favicon.href = resolved === "dark" ? "/icon-dark.webp" : "/icon-light.webp";
  }
}

/**
 * Tema mengikuti prefers-color-scheme pada kunjungan pertama.
 * Pilihan manual diterapkan sinkron sebelum paint agar bebas delay di mobile,
 * dan disimpan ke localStorage dengan try/catch.
 */
export function useTheme() {
  const [mode, setModeState] = useState<ThemeMode>(() =>
    typeof window === "undefined" ? "system" : readStoredMode(),
  );
  const [systemDark, setSystemDark] = useState<boolean>(systemPrefersDark);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const resolved: ResolvedTheme = mode === "system" ? (systemDark ? "dark" : "light") : mode;

  useLayoutEffect(() => {
    applyThemeToDocument(resolved);
  }, [resolved]);

  const setMode = useCallback(
    (nextMode: ThemeMode) => {
      const nextResolved: ResolvedTheme =
        nextMode === "system" ? (systemDark ? "dark" : "light") : nextMode;
      applyThemeToDocument(nextResolved);
      setModeState(nextMode);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
      } catch {
        // Abaikan: tema tetap berfungsi untuk sesi halaman ini.
      }
    },
    [systemDark],
  );

  return { mode, resolved, setMode };
}
