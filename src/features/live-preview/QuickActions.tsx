import type { CSSProperties } from "react";
import { KARTU_ADMIN } from "../../data/library-seed";
import type { SessionState } from "../../lib/library-engine";

interface QuickActionsProps {
  session: SessionState;
  onSend: (value: string) => void;
}

interface QuickChip {
  value: string;
  label?: string;
  mono?: boolean;
}

function chipsForStage(session: SessionState): QuickChip[] {
  switch (session.stage) {
    case "login":
      return [
        { value: "KARTU001", mono: true },
        { value: "Naja" },
        { value: "daftar", mono: true },
        { value: "ADMIN001", mono: true },
      ];
    case "menu": {
      const chips: QuickChip[] = [
        { value: "1", label: "Cari buku", mono: true },
        { value: "2", label: "Pinjam buku", mono: true },
        { value: "3", label: "Pinjaman saya", mono: true },
        { value: "4", label: "Kembalikan buku", mono: true },
      ];
      if (session.kartuAktif === KARTU_ADMIN) {
        chips.push(
          { value: "5", label: "Tambah buku", mono: true },
          { value: "6", label: "Lihat semua pinjaman", mono: true },
        );
      }
      chips.push({ value: "0", label: "Logout", mono: true });
      return chips;
    }
    case "cari":
      return [
        { value: "", label: "Tampilkan semua" },
        { value: "data", label: "kata kunci", mono: true },
      ];
    case "pinjam": {
      const kartu = session.kartuAktif;
      const dipinjam = kartu ? (session.pinjaman[kartu] ?? []) : [];
      const chips: QuickChip[] = [];
      session.judulBuku.forEach((judul, index) => {
        const id = index + 1;
        if (session.stokBuku[index] > 0 && !dipinjam.includes(id)) {
          chips.push({ value: String(id), label: judul, mono: true });
        }
      });
      return chips;
    }
    case "kembali": {
      const kartu = session.kartuAktif;
      const dipinjam = kartu ? (session.pinjaman[kartu] ?? []) : [];
      return dipinjam.map((id) => ({
        value: String(id),
        label: session.judulBuku[id - 1],
        mono: true,
      }));
    }
    case "daftar-lengkap":
    case "daftar-panggilan":
    case "tambah-judul":
    case "tambah-stok":
    case "selesai":
      return [];
  }
}

export function QuickActions({ session, onSend }: QuickActionsProps) {
  const chips = chipsForStage(session);
  if (chips.length === 0) return null;

  return (
    <div className="quick-actions" role="group" aria-label="Aksi cepat">
      {chips.map((chip, index) => (
        <button
          key={`${session.stage}-${chip.value}-${index}`}
          type="button"
          className="quick-chip"
          style={{ "--chip-i": index } as CSSProperties}
          onClick={() => onSend(chip.value)}
        >
          {chip.value !== "" ? (
            <span className={chip.mono ? "quick-chip__value" : undefined}>{chip.value}</span>
          ) : null}
          {chip.label ? <span>{chip.label}</span> : null}
        </button>
      ))}
    </div>
  );
}
