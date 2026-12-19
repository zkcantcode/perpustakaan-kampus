import { KARTU_ADMIN, MAKS_PINJAM } from "../../data/library-seed";
import { messages } from "../../data/messages";

/** Isi ringkasan proyek yang dirender di dalam Accordion section Proyek. */
export function ProjectSummaryContent() {
  return (
    <>
      <section className="summary-section">
        <h3>Tujuan program</h3>
        <p>
          Mengelola peminjaman buku perpustakaan kampus lewat terminal: mencari judul, meminjam,
          mengembalikan, mendaftar akun, serta memberi petugas kendali atas data buku dan seluruh
          pinjaman.
        </p>
      </section>

      <section className="summary-section">
        <h3>Fitur</h3>
        <p className="summary-subhead">Anggota</p>
        <ul className="summary-list">
          <li>Masuk dengan ID kartu, nama lengkap, atau nama panggilan.</li>
          <li>Membuat akun baru lewat daftar, lalu langsung mendapat ID kartu berikutnya.</li>
          <li>Mencari buku dari potongan judul; kolom kosong menampilkan semua buku.</li>
          <li>
            Meminjam maksimal {MAKS_PINJAM} buku; stok berkurang satu setiap peminjaman.
          </li>
          <li>Melihat pinjaman sendiri dan mengembalikan buku; stok bertambah satu.</li>
        </ul>
        <p className="summary-subhead">Petugas ({KARTU_ADMIN})</p>
        <ul className="summary-list">
          <li>Semua fitur anggota, tetapi hanya bisa masuk lewat ID kartu.</li>
          <li>Menambah buku baru beserta jumlah stoknya.</li>
          <li>Melihat semua pinjaman seluruh anggota.</li>
        </ul>
      </section>

      <section className="summary-section">
        <h3>Aturan</h3>
        <p>
          Peminjaman ditolak berurutan bila: ID bukan angka, ID tidak ditemukan, stok habis,
          buku yang sama sudah dipinjam, atau jumlah pinjaman sudah mencapai {MAKS_PINJAM}.
          Pemeriksaan pertama yang gagal menghentikan proses dan mencetak pesannya.
        </p>
        <p>
          Pendaftaran menolak nama kosong, kata terlarang ({messages.keywords.forbiddenNames.join(", ")}),
          dan nama atau panggilan yang sudah dipakai akun lain.
        </p>
      </section>

      <section className="summary-section">
        <h3>Struktur data</h3>
        <ul className="summary-list">
          <li>
            <code className="inline-code">nama_lengkap</code> dan{" "}
            <code className="inline-code">nama_panggilan</code>: dictionary dari ID kartu ke nama.
          </li>
          <li>
            <code className="inline-code">judul_buku</code> dan{" "}
            <code className="inline-code">stok_buku</code>: dua list sejajar; ID buku adalah posisi
            ditambah satu.
          </li>
          <li>
            <code className="inline-code">pinjaman</code>: dictionary dari ID kartu ke list ID buku
            yang sedang dipinjam.
          </li>
        </ul>
      </section>

      <section className="summary-section">
        <h3>Alur program</h3>
        <p>
          Program mencetak banner, meminta login atau daftar, lalu menampilkan menu berulang
          sampai pengguna logout. Setelah logout, program kembali ke layar masuk sampai pengguna
          mengetik keluar. Semua data hidup di memori selama program berjalan.
        </p>
      </section>
    </>
  );
}
