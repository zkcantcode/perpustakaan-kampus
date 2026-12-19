import type { ReactNode } from "react";
import type { BadgeTone } from "./NumberBadge";

interface ChipProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Chip({ children, tone = "lime", className }: ChipProps) {
  return <span className={`chip chip--${tone}${className ? ` ${className}` : ""}`}>{children}</span>;
}
