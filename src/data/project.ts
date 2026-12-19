export const PROJECT = {
  name: "Perpustakaan Kampus",
  group: "04",
  year: "2026",
  course: "Matematika Diskrit",
  language: "Python",
  programStudi: "Teknologi Informasi",
  fileName: "perpustakaan.py",
  hero: {
    headline: "PERPUSTAKAAN KAMPUS, SATU TERMINAL.",
    description:
      "Program Python buatan Kelompok 04. Masuk dengan ID kartu atau nama, cari buku, pinjam sampai tiga, lalu kembalikan.",
  },
  description:
    "Program berbasis Python untuk mengelola peminjaman buku perpustakaan kampus melalui terminal: pencarian judul, peminjaman maksimal 3 buku per anggota, pengembalian, pendaftaran akun, serta fitur petugas untuk menambah buku dan melihat seluruh pinjaman.",
  metadata: [
    { label: "Mata kuliah", value: "Matematika Diskrit" },
    { label: "Bahasa", value: "Python" },
    { label: "Program studi", value: "Teknologi Informasi" },
  ],
  footerNote: "Dibuat untuk tugas Project Akhir Matematika Diskrit",
} as const;
