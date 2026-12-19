import type { CSSProperties } from "react";
import type { Member } from "../../data/members";
import { NumberBadge, type BadgeTone } from "./NumberBadge";

interface MemberCardProps {
  member: Member;
  index: number;
}

const BADGE_TONES: readonly BadgeTone[] = ["lime", "sky", "pink", "ink", "lavender"];

/**
 * Kartu anggota bergaya kartu indeks: kotak nomor, nama besar,
 * peran dengan aksen, lalu baris NIM mono di kiri dan nomor di kanan.
 */
export function MemberCard({ member, index }: MemberCardProps) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <article
      className="member-card"
      style={{ "--stagger": index } as CSSProperties}
      aria-label={`${member.nama}, ${member.peran}, NIM ${member.nim}`}
    >
      <div className="member-card__head">
        <NumberBadge tone={BADGE_TONES[index % BADGE_TONES.length]}>{number}</NumberBadge>
        {index === 0 ? <span className="member-card__leader">Ketua</span> : null}
      </div>
      <h3 className="member-card__name">{member.nama}</h3>
      <p className="member-card__role">{member.peran}</p>
      <div className="member-card__foot">
        <span className="member-card__nim-label">NIM</span>
        <span className="member-card__nim tabular">{member.nim}</span>
        <span className="member-card__num tabular" aria-hidden="true">
          {number}
        </span>
      </div>
    </article>
  );
}
