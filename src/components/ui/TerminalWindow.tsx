import type { ReactNode, RefObject } from "react";

interface TerminalWindowProps {
  title: ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  ariaLabel?: string;
  regionTabIndex?: number;
  bodyAriaLabel?: string;
  bodyTabIndex?: number;
  bodyRef?: RefObject<HTMLDivElement | null>;
}

/**
 * Bingkai terminal bergaya jendela: tiga kotak kecil, judul mono,
 * badge status opsional, dan aksi opsional (mis. Putar ulang).
 * Isi selalu berasal dari engine/Python, komponen hanya membingkai.
 */
export function TerminalWindow({
  title,
  badge,
  actions,
  children,
  className,
  bodyClassName,
  ariaLabel,
  regionTabIndex,
  bodyAriaLabel,
  bodyTabIndex,
  bodyRef,
}: TerminalWindowProps) {
  return (
    <div
      className={`terminal-window${className ? ` ${className}` : ""}`}
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
      tabIndex={regionTabIndex}
    >
      <div className="terminal-window__bar">
        <span className="terminal-window__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="terminal-window__title">{title}</span>
        {badge ? <span className="terminal-window__badge">{badge}</span> : null}
        {actions ? <span className="terminal-window__actions">{actions}</span> : null}
      </div>
      <div
        ref={bodyRef}
        className={`terminal-window__body${bodyClassName ? ` ${bodyClassName}` : ""}`}
        role={bodyAriaLabel ? "region" : undefined}
        aria-label={bodyAriaLabel}
        tabIndex={bodyTabIndex}
      >
        {children}
      </div>
    </div>
  );
}
