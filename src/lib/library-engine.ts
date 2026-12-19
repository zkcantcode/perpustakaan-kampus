import { ACCOUNT_SEED, BOOK_SEED, KARTU_ADMIN, MAKS_PINJAM } from "../data/library-seed";
import { messages } from "../data/messages";

export type Stage =
  | "login"
  | "daftar-lengkap"
  | "daftar-panggilan"
  | "menu"
  | "cari"
  | "pinjam"
  | "kembali"
  | "tambah-judul"
  | "tambah-stok"
  | "selesai";

export interface SessionState {
  stage: Stage;
  namaLengkap: Record<string, string>;
  namaPanggilan: Record<string, string>;
  judulBuku: string[];
  stokBuku: number[];
  pinjaman: Record<string, number[]>;
  kartuAktif: string | null;
  pendingLengkap: string | null;
  pendingJudul: string | null;
}

export interface StepResult {
  state: SessionState;
  output: string[];
}

export interface Exchange {
  prompt: string;
  input: string;
  output: string[];
}

export interface ScriptRun {
  state: SessionState;
  lines: string[];
  exchanges: Exchange[];
}

/** Memecah string yang dicetak print() menjadi baris-baris terminal. */
export function flattenLines(lines: readonly string[]): string[] {
  return lines.flatMap((line) => line.split("\n"));
}

export function initialOutput(): string[] {
  return flattenLines([messages.banner]);
}

/** State awal, dibuat dari seed. Tidak pernah menyentuh DOM atau storage. */
export function createSession(): SessionState {
  const namaLengkap: Record<string, string> = {};
  const namaPanggilan: Record<string, string> = {};
  const pinjaman: Record<string, number[]> = {};

  for (const akun of ACCOUNT_SEED) {
    namaLengkap[akun.id] = akun.lengkap;
    namaPanggilan[akun.id] = akun.panggilan;
    pinjaman[akun.id] = [];
  }

  return {
    stage: "login",
    namaLengkap,
    namaPanggilan,
    judulBuku: BOOK_SEED.map((buku) => buku.judul),
    stokBuku: BOOK_SEED.map((buku) => buku.stok),
    pinjaman,
    kartuAktif: null,
    pendingLengkap: null,
    pendingJudul: null,
  };
}

function cloneState(state: SessionState): SessionState {
  const pinjaman: Record<string, number[]> = {};
  for (const kartu of Object.keys(state.pinjaman)) {
    pinjaman[kartu] = [...state.pinjaman[kartu]];
  }
  return {
    ...state,
    namaLengkap: { ...state.namaLengkap },
    namaPanggilan: { ...state.namaPanggilan },
    judulBuku: [...state.judulBuku],
    stokBuku: [...state.stokBuku],
    pinjaman,
  };
}

export function getPrompt(state: SessionState): string | null {
  switch (state.stage) {
    case "login":
      return messages.prompts.login;
    case "daftar-lengkap":
      return messages.prompts.daftarLengkap;
    case "daftar-panggilan":
      return messages.prompts.daftarPanggilan;
    case "menu":
      return messages.prompts.menu;
    case "cari":
      return messages.prompts.cari;
    case "pinjam":
      return messages.prompts.pinjam;
    case "kembali":
      return messages.prompts.kembali;
    case "tambah-judul":
      return messages.prompts.tambahJudul;
    case "tambah-stok":
      return messages.prompts.tambahStok;
    case "selesai":
      return null;
  }
}

/** Meniru cari_kartu(): ID kartu (tanpa peka huruf), nama lengkap, atau nama panggilan. */
export function findCard(
  masukan: string,
  namaLengkap: Record<string, string>,
  namaPanggilan: Record<string, string>,
): string {
  let hasil = "";
  const upper = masukan.toUpperCase();
  if (Object.hasOwn(namaLengkap, upper)) {
    hasil = upper;
  } else {
    for (const kartu of Object.keys(namaLengkap)) {
      // Admin hanya bisa masuk lewat ID kartu, bukan lewat nama.
      if (kartu !== KARTU_ADMIN) {
        const cocokLengkap = namaLengkap[kartu].toLowerCase() === masukan.toLowerCase();
        const cocokPanggilan = namaPanggilan[kartu].toLowerCase() === masukan.toLowerCase();
        if (cocokLengkap || cocokPanggilan) {
          hasil = kartu;
        }
      }
    }
  }
  return hasil;
}

function isDigits(value: string): boolean {
  return /^[0-9]+$/.test(value);
}

function center4(value: string): string {
  if (value.length >= 4) return value;
  const padding = 4 - value.length;
  const left = Math.floor(padding / 2);
  return " ".repeat(left) + value + " ".repeat(padding - left);
}

/** Meniru tampilkan_buku(): tabel teks dengan lebar kolom mengikuti judul terpanjang. */
export function formatBookTable(
  ids: readonly number[],
  judulBuku: readonly string[],
  stokBuku: readonly number[],
): string[] {
  if (ids.length === 0) {
    return [messages.bookNotFound];
  }

  let lebar = 5;
  for (const idBuku of ids) {
    const judul = judulBuku[idBuku - 1];
    if (judul.length > lebar) {
      lebar = judul.length;
    }
  }

  const garis = "+------+" + "-".repeat(lebar + 2) + "+------+";
  const lines = [
    garis,
    "|  ID  | " + "Judul".padEnd(lebar) + " | Stok |",
    garis,
  ];

  for (const idBuku of ids) {
    const judul = judulBuku[idBuku - 1];
    const stok = stokBuku[idBuku - 1];
    lines.push(
      "| " +
        center4(String(idBuku)) +
        " | " +
        judul.padEnd(lebar) +
        " | " +
        center4(String(stok)) +
        " |",
    );
  }

  lines.push(garis);
  return lines;
}

function menuPrintLines(kartu: string | null): string[] {
  const lines: string[] = [
    messages.menuHeading,
    messages.menu.cari,
    messages.menu.pinjam,
    messages.menu.pinjamanSaya,
    messages.menu.kembalikan,
  ];
  if (kartu === KARTU_ADMIN) {
    lines.push(messages.menu.tambahBuku, messages.menu.lihatSemua);
  }
  lines.push(messages.menu.logout);
  return lines;
}

function withMenu(kartu: string | null, before: readonly string[] = []): string[] {
  return flattenLines([...before, ...menuPrintLines(kartu)]);
}

function pinjamanSayaLines(state: SessionState, kartu: string): string[] {
  const daftar = state.pinjaman[kartu] ?? [];
  if (daftar.length === 0) {
    return [messages.noLoan];
  }
  const lines: string[] = [messages.myLoansHeading];
  for (const idBuku of daftar) {
    lines.push(messages.loanItem(idBuku, state.judulBuku[idBuku - 1]));
  }
  return lines;
}

function lihatSemuaPinjamanLines(state: SessionState): string[] {
  const lines: string[] = [];
  for (const kartu of Object.keys(state.pinjaman)) {
    for (const idBuku of state.pinjaman[kartu]) {
      lines.push(
        messages.adminLoanItem(
          state.namaLengkap[kartu],
          state.namaPanggilan[kartu],
          state.judulBuku[idBuku - 1],
        ),
      );
    }
  }
  if (lines.length === 0) {
    return [messages.noLoansAtAll];
  }
  return lines;
}

function backToMenu(state: SessionState, output: readonly string[]): StepResult {
  return {
    state: { ...state, stage: "menu" },
    output: withMenu(state.kartuAktif, output),
  };
}

function backToLogin(state: SessionState, output: readonly string[]): StepResult {
  return {
    state: {
      ...state,
      stage: "login",
      kartuAktif: null,
      pendingLengkap: null,
      pendingJudul: null,
    },
    output: flattenLines([...output, messages.banner]),
  };
}

/** Memproses satu baris input. Fungsi murni: tidak mengubah state lama. */
export function step(prevState: SessionState, input: string): StepResult {
  const state = cloneState(prevState);

  switch (state.stage) {
    case "login": {
      const masukan = input.trim();
      const lower = masukan.toLowerCase();

      if (lower === messages.keywords.keluar) {
        return {
          state: {
            ...state,
            stage: "selesai",
            kartuAktif: null,
            pendingLengkap: null,
            pendingJudul: null,
          },
          output: [messages.programClosed],
        };
      }

      if (lower === messages.keywords.daftar) {
        return {
          state: { ...state, stage: "daftar-lengkap", pendingLengkap: null },
          output: [],
        };
      }

      const kartu = findCard(masukan, state.namaLengkap, state.namaPanggilan);
      if (kartu === "") {
        return backToLogin(state, [messages.loginNotFound]);
      }

      return {
        state: { ...state, stage: "menu", kartuAktif: kartu },
        output: withMenu(kartu, [messages.welcome(state.namaPanggilan[kartu])]),
      };
    }

    case "daftar-lengkap": {
      return {
        state: { ...state, stage: "daftar-panggilan", pendingLengkap: input.trim() },
        output: [],
      };
    }

    case "daftar-panggilan": {
      const lengkap = state.pendingLengkap ?? "";
      const panggil = input.trim();
      const kataTerlarang = messages.keywords.forbiddenNames as readonly string[];

      if (lengkap === "" || panggil === "") {
        return backToLogin(state, [messages.emptyName]);
      }

      if (
        kataTerlarang.includes(lengkap.toLowerCase()) ||
        kataTerlarang.includes(panggil.toLowerCase())
      ) {
        return backToLogin(state, [messages.forbiddenName]);
      }

      if (
        findCard(lengkap, state.namaLengkap, state.namaPanggilan) !== "" ||
        findCard(panggil, state.namaLengkap, state.namaPanggilan) !== ""
      ) {
        return backToLogin(state, [messages.duplicateName]);
      }

      const idKartu = "KARTU" + String(Object.keys(state.namaLengkap).length).padStart(3, "0");
      state.namaLengkap[idKartu] = lengkap;
      state.namaPanggilan[idKartu] = panggil;
      state.pinjaman[idKartu] = [];
      state.pendingLengkap = null;
      state.kartuAktif = idKartu;

      return {
        state: { ...state, stage: "menu" },
        output: withMenu(idKartu, [
          messages.accountCreated(idKartu),
          messages.welcome(panggil),
        ]),
      };
    }

    case "menu": {
      const kartu = state.kartuAktif;
      const pilihan = input;

      if (pilihan === "1") {
        state.stage = "cari";
        return { state, output: [] };
      }

      if (pilihan === "2") {
        state.stage = "pinjam";
        return { state, output: [] };
      }

      if (pilihan === "3") {
        return backToMenu(state, kartu ? pinjamanSayaLines(state, kartu) : [messages.noLoan]);
      }

      if (pilihan === "4") {
        const daftar = kartu ? (state.pinjaman[kartu] ?? []) : [];
        if (daftar.length === 0) {
          return backToMenu(state, [messages.noLoan]);
        }
        state.stage = "kembali";
        return { state, output: pinjamanSayaLines(state, kartu as string) };
      }

      if (pilihan === "5" && kartu === KARTU_ADMIN) {
        state.stage = "tambah-judul";
        return { state, output: [] };
      }

      if (pilihan === "6" && kartu === KARTU_ADMIN) {
        return backToMenu(state, lihatSemuaPinjamanLines(state));
      }

      if (pilihan === "0") {
        return backToLogin(state, [messages.goodbye]);
      }

      return backToMenu(state, [messages.invalidChoice]);
    }

    case "cari": {
      const kata = input.toLowerCase();
      const hasil: number[] = [];
      for (let i = 0; i < state.judulBuku.length; i += 1) {
        if (state.judulBuku[i].toLowerCase().includes(kata)) {
          hasil.push(i + 1);
        }
      }
      return backToMenu(state, formatBookTable(hasil, state.judulBuku, state.stokBuku));
    }

    case "pinjam": {
      const kartu = state.kartuAktif as string;
      const teks = input;

      if (!isDigits(teks)) {
        return backToMenu(state, [messages.idNotNumber]);
      }

      const idBuku = Number.parseInt(teks, 10);
      if (idBuku < 1 || idBuku > state.judulBuku.length) {
        return backToMenu(state, [messages.bookNotFound]);
      }
      if (state.stokBuku[idBuku - 1] === 0) {
        return backToMenu(state, [messages.outOfStock]);
      }
      if (state.pinjaman[kartu].includes(idBuku)) {
        return backToMenu(state, [messages.alreadyBorrowed]);
      }
      if (state.pinjaman[kartu].length >= MAKS_PINJAM) {
        return backToMenu(state, [messages.maxBorrow(MAKS_PINJAM)]);
      }

      state.stokBuku[idBuku - 1] -= 1;
      state.pinjaman[kartu].push(idBuku);
      return backToMenu(state, [messages.borrowSuccess(state.judulBuku[idBuku - 1])]);
    }

    case "kembali": {
      const kartu = state.kartuAktif as string;
      const teks = input;

      if (isDigits(teks) && state.pinjaman[kartu].includes(Number.parseInt(teks, 10))) {
        const idBuku = Number.parseInt(teks, 10);
        state.pinjaman[kartu] = state.pinjaman[kartu].filter((id) => id !== idBuku);
        state.stokBuku[idBuku - 1] += 1;
        return backToMenu(state, [messages.returned]);
      }

      return backToMenu(state, [messages.notInYourLoans]);
    }

    case "tambah-judul": {
      state.pendingJudul = input;
      state.stage = "tambah-stok";
      return { state, output: [] };
    }

    case "tambah-stok": {
      const judul = state.pendingJudul ?? "";
      const stok = input;

      if (judul === "" || !isDigits(stok)) {
        state.pendingJudul = null;
        return backToMenu(state, [messages.invalidData]);
      }

      state.judulBuku.push(judul);
      state.stokBuku.push(Number.parseInt(stok, 10));
      state.pendingJudul = null;
      return backToMenu(state, [messages.bookAdded(state.judulBuku.length)]);
    }

    case "selesai":
      return { state, output: [] };
  }
}

/** Menjalankan deretan input dari state awal. Dipakai UI (showcase) dan test. */
export function runScript(inputs: readonly string[]): ScriptRun {
  let state = createSession();
  const lines = initialOutput();
  const exchanges: Exchange[] = [];

  for (const input of inputs) {
    const prompt = getPrompt(state);
    if (prompt === null) break;
    const result = step(state, input);
    state = result.state;
    lines.push(...result.output);
    exchanges.push({ prompt, input, output: result.output });
  }

  return { state, lines, exchanges };
}
