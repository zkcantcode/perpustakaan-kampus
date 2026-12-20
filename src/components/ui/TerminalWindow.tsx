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
        <span className="fluent-tab-pill fluent-tab-pill--terminal">
          <span className="fluent-tab-pill__dot" aria-hidden="true" />
          <span className="terminal-window__title">{title}</span>
        </span>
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
