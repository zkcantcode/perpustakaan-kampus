import { ExternalLink } from "lucide-react";
import { PageContainer } from "../components/layout/PageContainer";
import { CodeBlock } from "../components/ui/CodeBlock";
import { SectionHeading } from "../components/ui/SectionHeading";

const FUNGSI_SEED = `judul_buku = [
    "Matematika Diskrit",
    "Pemrograman Dasar",
    "Struktur Data dan Algoritma",
    "Arsitektur Komputer",
    "Kalkulus Dasar",
]
stok_buku = [3, 2, 2, 1, 4]`;

const FUNGSI_INDEKS = `for id_buku in daftar_id:
    judul = judul_buku[id_buku - 1]
    stok = stok_buku[id_buku - 1]
    print("| " + str(id_buku).center(4) + " | " + judul.ljust(lebar) + " | " + str(stok).center(4) + " |")`;

const RELASI_AWAL = `# Data pinjaman
pinjaman = {}
for kartu in nama_lengkap:
    pinjaman[kartu] = []`;

const RELASI_CATAT = `stok_buku[id_buku - 1] = stok_buku[id_buku - 1] - 1
pinjaman[kartu].append(id_buku)
print("Berhasil meminjam:", judul_buku[id_buku - 1])`;

const LOGIKA_PINJAM = `    if not teks.isdigit():
        print("ID harus berupa angka!")
    else:
        id_buku = int(teks)
        if id_buku < 1 or id_buku > len(judul_buku):
            print("Buku tidak ditemukan.")
        elif stok_buku[id_buku - 1] == 0:
            print("Maaf, stok buku habis.")
        elif id_buku in pinjaman[kartu]:
            print("Kamu sedang meminjam buku ini.")
        elif len(pinjaman[kartu]) >= MAKS_PINJAM:
            print("Maksimal meminjam", MAKS_PINJAM, "buku.")
        else:
            stok_buku[id_buku - 1] = stok_buku[id_buku - 1] - 1
            pinjaman[kartu].append(id_buku)
            print("Berhasil meminjam:", judul_buku[id_buku - 1])`;

export function ConceptSection() {
  return (
    <section id="konsep" aria-labelledby="konsep-heading" className="section-y">
      <PageContainer>
        <SectionHeading
          id="konsep-heading"
          nomor="03"
          label="Konsep"
          lines={["STRUKTUR DATA DI BALIK", "BUKU DAN ANGGOTA"]}
          intro="Implementasi program dipandang lewat tiga konsep Matematika Diskrit: fungsi, relasi, dan logika."
        />

        <div className="concept-list">
          <div className="concept-row" data-reveal>
            <div className="concept-row__text">
              <span className="concept-num" aria-hidden="true">
                01
              </span>
              <h3 className="type-sub">Fungsi</h3>
              <p className="concept-row__body">
                Daftar buku disimpan sebagai list. ID buku adalah posisi ditambah satu, sehingga
                ID yang valid dipetakan ke tepat satu judul dan satu stok lewat indeks{" "}
                <code className="inline-code">judul_buku[id - 1]</code> dan{" "}
                <code className="inline-code">stok_buku[id - 1]</code>.
              </p>
            </div>
            <div className="concept-row__code concept-code-stack">
              <CodeBlock code={FUNGSI_SEED} />
              <CodeBlock code={FUNGSI_INDEKS} />
            </div>
          </div>

          <div className="concept-row concept-row--reverse" data-reveal>
            <div className="concept-row__text">
              <span className="concept-num" aria-hidden="true">
                02
              </span>
              <h3 className="type-sub">Relasi</h3>
              <p className="concept-row__body">
                <code className="inline-code">pinjaman</code> adalah dictionary dari ID kartu ke
                daftar ID buku. Pasangan (kartu, buku) yang tercatat di dalamnya membentuk relasi
                peminjaman antara anggota dan buku.
              </p>
              <p className="concept-row__body">
                Saat buku dipinjam, ID buku ditambahkan ke daftar milik kartu dan stok buku
                berkurang satu. Saat dikembalikan, pasangan itu dihapus dan stok bertambah satu.
              </p>
            </div>
            <div className="concept-row__code concept-code-stack">
              <CodeBlock code={RELASI_AWAL} />
              <CodeBlock code={RELASI_CATAT} />
            </div>
          </div>

          <div className="concept-row" data-reveal>
            <div className="concept-row__text">
              <span className="concept-num" aria-hidden="true">
                03
              </span>
              <h3 className="type-sub">Logika</h3>
              <p className="concept-row__body">
                Peminjaman berhasil bila semua syarat terpenuhi secara bersamaan:
              </p>
              <div
                className="concept-formula"
                role="math"
                aria-label="Peminjaman berhasil jika dan hanya jika ID berupa angka, buku ada, stok lebih dari nol, belum sedang dipinjam, dan jumlah pinjaman kurang dari tiga."
              >
                <code>
                  berhasil ⇔ angka ∧ ada ∧ stok &gt; 0 ∧ ¬sudahDipinjam ∧ jumlahPinjaman &lt; 3
                </code>
              </div>
              <p className="concept-row__body">
                Rangkaian <code className="inline-code">if</code> /{" "}
                <code className="inline-code">elif</code> di kode adalah cara program memeriksa
                konjungsi ini sambil menentukan pesan kegagalan yang tepat. Urutan pemeriksaan
                menentukan pesan mana yang muncul lebih dulu.
              </p>
              <a
                className="btn btn-outline mt-4"
                href="https://docs.python.org/3/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Manual resmi Python
                <ExternalLink size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
            <div className="concept-row__code">
              <CodeBlock code={LOGIKA_PINJAM} />
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
