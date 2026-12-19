import type { CSSProperties } from "react";
import { Chip } from "./Chip";
import { NumberBadge, type BadgeTone } from "./NumberBadge";

export interface RuleRow {
  urutan: number;
  pemeriksaan: string;
  pesan: string;
}

interface RuleListProps {
  title: string;
  intro: string;
  rows: readonly RuleRow[];
  ariaLabel: string;
}

const BADGE_TONES: readonly BadgeTone[] = ["lime", "sky", "pink", "lavender"];

/**
 * Daftar kartu aturan bernomor. Garis vertikal tipis menghubungkan
 * nomor untuk menegaskan bahwa urutan pemeriksaan adalah prioritas.
 * Pesan gagal selalu teks mono di dalam chip, bukan warna semata.
 */
export function RuleList({ title, intro, rows, ariaLabel }: RuleListProps) {
  return (
    <div className="rule-group">
      <h3 className="rule-group__title">{title}</h3>
      <p className="rule-group__intro">{intro}</p>
      <ol className="rule-list" aria-label={ariaLabel}>
        {rows.map((row, index) => (
          <li
            key={row.urutan}
            className="rule-item"
            style={{ "--stagger": index } as CSSProperties}
          >
            <NumberBadge tone={BADGE_TONES[index % BADGE_TONES.length]}>
              {String(row.urutan).padStart(2, "0")}
            </NumberBadge>
            <p className="rule-item__check">{row.pemeriksaan}</p>
            <Chip tone="pink" className="rule-item__chip">
              {row.pesan}
            </Chip>
          </li>
        ))}
      </ol>
    </div>
  );
}
