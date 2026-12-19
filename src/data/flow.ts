import { runScript, type Exchange } from "../lib/library-engine";

/**
 * Cuplikan Cara kerja diambil dari engine yang sama dengan Live Preview.
 * Satu sesi: masuk sebagai Naja, cari "dasar", pinjam buku 1, lalu kembalikan.
 */
const FLOW_SCRIPT = ["Naja", "1", "dasar", "2", "1", "4", "1", "0", "keluar"];
const flowRun = runScript(FLOW_SCRIPT);
const exchanges = flowRun.exchanges;

export interface FlowStep {
  id: string;
  title: string;
  description: string;
  exchanges: Exchange[];
}

export const FLOW_STEPS: readonly FlowStep[] = [
  {
    id: "masuk",
    title: "Masuk",
    description:
      "Ketik ID kartu, nama lengkap, atau nama panggilan. Petugas hanya bisa masuk lewat ID kartu.",
    exchanges: [exchanges[0]],
  },
  {
    id: "cari",
    title: "Cari",
    description:
      "Ketik sebagian judul, atau kosongkan untuk melihat semua buku. Pencarian tidak peka huruf besar/kecil.",
    exchanges: [exchanges[2]],
  },
  {
    id: "pinjam",
    title: "Pinjam",
    description:
      "Masukkan ID buku. Stok berkurang satu dan tiap anggota maksimal meminjam 3 buku.",
    exchanges: [exchanges[4]],
  },
  {
    id: "kembalikan",
    title: "Kembalikan",
    description:
      "Pilih ID dari daftar pinjamanmu. Stok bertambah satu dan buku hilang dari daftar pinjaman.",
    exchanges: [exchanges[5], exchanges[6]],
  },
];

export const FLOW_NOTE =
  "Akun baru dibuat lewat daftar. Petugas (ADMIN001) mendapat dua menu tambahan: tambah buku dan lihat semua pinjaman.";
