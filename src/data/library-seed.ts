export const KARTU_ADMIN = "ADMIN001";
export const MAKS_PINJAM = 3;

export interface AccountSeed {
  id: string;
  lengkap: string;
  panggilan: string;
}

export const ACCOUNT_SEED: readonly AccountSeed[] = [
  { id: "ADMIN001", lengkap: "Petugas Perpustakaan", panggilan: "Petugas" },
  { id: "KARTU001", lengkap: "Naja Syakira", panggilan: "Naja" },
  { id: "KARTU002", lengkap: "Septriana Ramadhani", panggilan: "Ana" },
  { id: "KARTU003", lengkap: "Wardatul Humairo", panggilan: "Humairo" },
  { id: "KARTU004", lengkap: "Jesika", panggilan: "Jesika" },
  { id: "KARTU005", lengkap: "M. Zihan Kholidi", panggilan: "Zihan" },
];

export interface BookSeed {
  judul: string;
  stok: number;
}

export const BOOK_SEED: readonly BookSeed[] = [
  { judul: "Matematika Diskrit", stok: 3 },
  { judul: "Pemrograman Dasar", stok: 2 },
  { judul: "Struktur Data dan Algoritma", stok: 2 },
  { judul: "Arsitektur Komputer", stok: 1 },
  { judul: "Kalkulus Dasar", stok: 4 },
];
