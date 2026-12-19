import { Fragment, type CSSProperties } from "react";

interface SectionTitleProps {
  id: string;
  lines: readonly [string, string];
  as?: "h1" | "h2";
  variant?: "hero" | "section" | "closing";
  animated?: boolean;
  className?: string;
}

/**
 * Satu elemen heading dengan dua baris tetap: baris pertama warna teks,
 * baris kedua aksen. `--chars` (panjang baris terpanjang) dipakai CSS
 * untuk menghitung ukuran fluid dari lebar kontainer pada 640px ke atas.
 */
export function SectionTitle({
  id,
  lines,
  as: Heading = "h2",
  variant = "section",
  animated = false,
  className,
}: SectionTitleProps) {
  const chars = Math.max(lines[0].length, lines[1].length);
  const classes = [
    variant === "hero" ? "type-display hero-title" : "type-section",
    "section-title",
    variant === "closing" ? "closing-heading" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Heading
      id={id}
      className={classes}
      style={{ "--chars": chars } as CSSProperties}
    >
      {lines.map((line, index) => (
        <Fragment key={index}>
          {/* Spasi tetap ada di antara dua span blok agar nama aksesibel utuh. */}
          {index > 0 ? " " : null}
          <span
            className={[
              "title-line",
              index === 1 ? "title-line--accent" : "",
              animated ? "hero-line-mask" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span
              className={
                animated ? "title-line__inner hero-line-inner" : "title-line__inner"
              }
            >
              {line}
            </span>
          </span>
        </Fragment>
      ))}
    </Heading>
  );
}
