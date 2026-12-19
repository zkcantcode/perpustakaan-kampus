export interface Member {
  nama: string;
  peran: string;
  nim: string;
}

/**
 * Data anggota Kelompok 04 (nama, peran, NIM).
 * Urutan mengikuti daftar anggota kelompok yang terbaru.
 */
export const MEMBERS: readonly Member[] = [
  { nama: "Naja Syakira", peran: "Ketua Kelompok", nim: "260306014" },
  { nama: "Septriana Ramadhani", peran: "Anggota Kelompok", nim: "260306041" },
  { nama: "Wardatul Humairo", peran: "Anggota Kelompok", nim: "260306056" },
  { nama: "Jesika", peran: "Anggota Kelompok", nim: "260306077" },
  { nama: "M. Zihan Kholidi", peran: "Anggota Kelompok", nim: "260306032" },
];
