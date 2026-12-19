import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { SectionTitle } from "./SectionTitle";

interface SectionHeadingProps {
  id: string;
  nomor: string;
  label: string;
  lines: readonly [string, string];
  intro?: ReactNode;
  className?: string;
}

/** Heading section editorial: label bersama, judul dua baris, intro stacked. */
export function SectionHeading({ id, nomor, label, lines, intro, className }: SectionHeadingProps) {
  const classes = ["section-heading", "sh", className ?? ""].filter(Boolean).join(" ");

  return (
    <div className={classes} data-reveal>
      <div className="section-heading__main">
        <Eyebrow nomor={nomor} label={label} />
        <SectionTitle id={id} lines={lines} />
      </div>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  );
}
