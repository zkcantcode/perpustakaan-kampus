export type BadgeTone = "lime" | "sky" | "pink" | "lavender" | "peach" | "ink" | "coral";

interface NumberBadgeProps {
  children: string;
  tone?: BadgeTone;
  className?: string;
}

/** Kotak nomor mono bertepi ink. */
export function NumberBadge({ children, tone = "lime", className }: NumberBadgeProps) {
  return (
    <span
      className={`number-badge number-badge--${tone}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
