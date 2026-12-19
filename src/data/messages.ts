/**
 * Semua teks yang dicetak program Perpustakaan Kampus.
 * Disalin verbatim dari perpustakaan.py agar engine dan fixture memakai sumber yang sama.
 */
export const messages = {
  banner: "\n===== PERPUSTAKAAN KAMPUS =====",
  loginNotFound: "Akun tidak ditemukan. Ketik 'daftar' untuk membuat akun baru.",
  programClosed: "Program ditutup.",
  goodbye: "Sampai jumpa!",

  welcome: (panggilan: string) => `Selamat datang, ${panggilan}`,
  accountCreated: (idKartu: string) => `Akun berhasil dibuat! ID Kartu kamu: ${idKartu}`,

  emptyName: "Nama lengkap dan nama panggilan tidak boleh kosong!",
  forbiddenName: "Nama itu tidak boleh dipakai.",
  duplicateName: "Nama lengkap atau nama panggilan sudah terdaftar.",

  noLoan: "Kamu belum meminjam buku apa pun.",
  myLoansHeading: "Buku yang kamu pinjam:",
  loanItem: (idBuku: number, judul: string) => `- ${idBuku} ${judul}`,

  bookNotFound: "Buku tidak ditemukan.",
  idNotNumber: "ID harus berupa angka!",
  outOfStock: "Maaf, stok buku habis.",
  alreadyBorrowed: "Kamu sedang meminjam buku ini.",
  maxBorrow: (maks: number) => `Maksimal meminjam ${maks} buku.`,
  borrowSuccess: (judul: string) => `Berhasil meminjam: ${judul}`,

  returned: "Buku berhasil dikembalikan. Terima kasih!",
  notInYourLoans: "Buku itu tidak ada di daftar pinjamanmu.",

  invalidData: "Data tidak valid!",
  bookAdded: (idBuku: number) => `Buku ditambahkan dengan ID ${idBuku}`,
  noLoansAtAll: "Belum ada buku yang dipinjam.",
  adminLoanItem: (lengkap: string, panggilan: string, judul: string) =>
    `- ${lengkap} (${panggilan}) meminjam ${judul}`,

  invalidChoice: "Pilihan tidak valid.",
  menuHeading: "\n--- MENU ---",
  menu: {
    cari: "1. Cari buku",
    pinjam: "2. Pinjam buku",
    pinjamanSaya: "3. Pinjaman saya",
    kembalikan: "4. Kembalikan buku",
    tambahBuku: "5. Tambah buku (admin)",
    lihatSemua: "6. Lihat semua pinjaman (admin)",
    logout: "0. Logout",
  },

  prompts: {
    login:
      "Masukkan nama atau ID Kartu (ketik 'daftar' jika belum punya akun, 'keluar' untuk menutup): ",
    daftarLengkap: "Masukkan nama lengkap: ",
    daftarPanggilan: "Masukkan nama panggilan: ",
    menu: "Pilih menu: ",
    cari: "Cari judul buku (kosongkan untuk semua): ",
    pinjam: "Masukkan ID buku yang ingin dipinjam: ",
    kembali: "Masukkan ID buku yang dikembalikan: ",
    tambahJudul: "Judul buku: ",
    tambahStok: "Jumlah stok: ",
  },

  keywords: {
    daftar: "daftar",
    keluar: "keluar",
    forbiddenNames: ["daftar", "keluar", "admin", "petugas", "perpustakaan"],
  },
} as const;
