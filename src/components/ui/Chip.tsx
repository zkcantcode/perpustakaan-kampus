import type { ReactNode } from "react";
import type { BadgeTone } from "./NumberBadge";

interface ChipProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

/** Chip tag kecil bertepi ink; dipakai untuk meta proyek dan pesan aturan. */
export function Chip({ children, tone = "lime", className }: ChipProps) {
  return <span className={`chip chip--${tone}${className ? ` ${className}` : ""}`}>{children}</span>;
}
