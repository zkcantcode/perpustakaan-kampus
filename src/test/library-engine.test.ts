import { describe, expect, it } from "vitest";
import { ACCOUNT_SEED, BOOK_SEED, MAKS_PINJAM } from "../data/library-seed";
import {
  createSession,
  findCard,
  formatBookTable,
  getPrompt,
  step,
} from "../lib/library-engine";

describe("createSession", () => {
  it("menyalin seed akun, buku, stok, dan pinjaman kosong", () => {
    const session = createSession();

    expect(session.stage).toBe("login");
    expect(session.kartuAktif).toBeNull();
    expect(Object.keys(session.namaLengkap)).toHaveLength(ACCOUNT_SEED.length);
    expect(session.judulBuku).toEqual(BOOK_SEED.map((buku) => buku.judul));
    expect(session.stokBuku).toEqual(BOOK_SEED.map((buku) => buku.stok));
    for (const akun of ACCOUNT_SEED) {
      expect(session.namaLengkap[akun.id]).toBe(akun.lengkap);
      expect(session.namaPanggilan[akun.id]).toBe(akun.panggilan);
      expect(session.pinjaman[akun.id]).toEqual([]);
    }
  });

  it("membuat state baru yang tidak berbagi referensi dengan pemanggil sebelumnya", () => {
    const first = createSession();
    first.stokBuku[0] = 99;
    first.pinjaman["KARTU001"].push(1);

    const second = createSession();
    expect(second.stokBuku[0]).toBe(3);
    expect(second.pinjaman["KARTU001"]).toEqual([]);
  });
});

describe("findCard", () => {
  const session = createSession();

  it("menerima ID kartu tanpa peka huruf besar/kecil", () => {
    expect(findCard("kartu001", session.namaLengkap, session.namaPanggilan)).toBe("KARTU001");
    expect(findCard("admin001", session.namaLengkap, session.namaPanggilan)).toBe("ADMIN001");
  });

  it("menerima nama lengkap atau nama panggilan, tanpa peka huruf", () => {
    expect(findCard("naja", session.namaLengkap, session.namaPanggilan)).toBe("KARTU001");
    expect(findCard("NAJA SYAKIRA", session.namaLengkap, session.namaPanggilan)).toBe("KARTU001");
    expect(findCard("M. Zihan Kholidi", session.namaLengkap, session.namaPanggilan)).toBe("KARTU005");
  });

  it("tidak menerima petugas lewat nama atau panggilan", () => {
    expect(findCard("Petugas", session.namaLengkap, session.namaPanggilan)).toBe("");
    expect(findCard("Petugas Perpustakaan", session.namaLengkap, session.namaPanggilan)).toBe("");
  });

  it("mengembalikan string kosong bila tidak cocok", () => {
    expect(findCard("Tidak Ada", session.namaLengkap, session.namaPanggilan)).toBe("");
    expect(findCard("constructor", session.namaLengkap, session.namaPanggilan)).toBe("");
    expect(findCard("__proto__", session.namaLengkap, session.namaPanggilan)).toBe("");
    expect(findCard("toString", session.namaLengkap, session.namaPanggilan)).toBe("");
  });
});

describe("formatBookTable", () => {
  it("mencetak tabel 45 karakter untuk seluruh buku seed", () => {
    const session = createSession();
    const lines = formatBookTable([1, 2, 3, 4, 5], session.judulBuku, session.stokBuku);

    expect(lines).toEqual([
      "+------+-----------------------------+------+",
      "|  ID  | Judul                       | Stok |",
      "+------+-----------------------------+------+",
      "|  1   | Matematika Diskrit          |  3   |",
      "|  2   | Pemrograman Dasar           |  2   |",
      "|  3   | Struktur Data dan Algoritma |  2   |",
      "|  4   | Arsitektur Komputer         |  1   |",
      "|  5   | Kalkulus Dasar              |  4   |",
      "+------+-----------------------------+------+",
    ]);
    for (const line of lines) {
      expect(line).toHaveLength(45);
    }
  });

  it("menyempitkan tabel mengikuti judul terpanjang pada baris yang ditampilkan", () => {
    const session = createSession();
    const lines = formatBookTable([2, 5], session.judulBuku, session.stokBuku);

    expect(lines[0]).toBe("+------+-------------------+------+");
    expect(lines[3]).toBe("|  2   | Pemrograman Dasar |  2   |");
    expect(lines[4]).toBe("|  5   | Kalkulus Dasar    |  4   |");
  });

  it("memakai lebar minimum 5 untuk judul pendek", () => {
    const lines = formatBookTable([1], ["Buku", "Lain"], [0, 9]);
    expect(lines).toEqual([
      "+------+-------+------+",
      "|  ID  | Judul | Stok |",
      "+------+-------+------+",
      "|  1   | Buku  |  0   |",
      "+------+-------+------+",
    ]);
  });

  it("mencetak pesan tidak ditemukan untuk daftar kosong", () => {
    expect(formatBookTable([], ["A"], [1])).toEqual(["Buku tidak ditemukan."]);
  });
});

describe("step sebagai fungsi murni", () => {
  it("tidak mengubah state lama saat meminjam", () => {
    const awal = createSession();
    const login = step(awal, "Naja");
    const pilihPinjam = step(login.state, "2");
    const hasil = step(pilihPinjam.state, "1");

    expect(hasil.output).toContain("Berhasil meminjam: Matematika Diskrit");
    expect(hasil.state.stokBuku[0]).toBe(2);
    expect(hasil.state.pinjaman["KARTU001"]).toEqual([1]);

    expect(awal.stokBuku[0]).toBe(3);
    expect(awal.pinjaman["KARTU001"]).toEqual([]);
    expect(pilihPinjam.state.stokBuku[0]).toBe(3);
    expect(pilihPinjam.state.pinjaman["KARTU001"]).toEqual([]);
  });

  it("mengembalikan stok dan daftar pinjaman saat buku dikembalikan", () => {
    let state = createSession();
    for (const input of ["Naja", "2", "1", "4", "1"]) {
      state = step(state, input).state;
    }
    expect(state.stokBuku[0]).toBe(3);
    expect(state.pinjaman["KARTU001"]).toEqual([]);
  });

  it("memakai MAKS_PINJAM dari seed", () => {
    expect(MAKS_PINJAM).toBe(3);
    let state = createSession();
    for (const input of ["Naja", "2", "1", "2", "2", "2", "3", "2", "5"]) {
      state = step(state, input).state;
    }
    expect(state.pinjaman["KARTU001"]).toEqual([1, 2, 3]);
    expect(state.stokBuku[4]).toBe(4);
  });

  it("tidak menyediakan prompt setelah program ditutup", () => {
    const state = step(createSession(), "keluar").state;
    expect(state.stage).toBe("selesai");
    expect(getPrompt(state)).toBeNull();
    expect(step(state, "apa pun").output).toEqual([]);
  });
});
