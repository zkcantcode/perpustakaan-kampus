import { Fragment, useState } from "react";
import { PageContainer } from "../components/layout/PageContainer";
import { CodeBlock } from "../components/ui/CodeBlock";
import { SectionHeading } from "../components/ui/SectionHeading";

function PythonIcon() {
  return (
    <svg
      width={17}
      height={17}
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      aria-hidden="true"
    >
      <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09z" />
      <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z" />
    </svg>
  );
}

interface LogicPredicate {
  id: string;
  label: string;
  lines: readonly number[];
  note: string;
}

const LOGIC_PREDICATES: readonly LogicPredicate[] = [
  {
    id: "berhasil",
    label: "berhasil",
    lines: [13, 14, 15, 16],
    note: "Semua syarat terpenuhi → stok berkurang 1 dan buku dicatat ke pinjaman.",
  },
  {
    id: "angka",
    label: "angka",
    lines: [1, 2],
    note: "Bila gagal → cetak \"ID harus berupa angka!\"",
  },
  {
    id: "ada",
    label: "ada",
    lines: [5, 6],
    note: "Bila ID di luar rentang → cetak \"Buku tidak ditemukan.\"",
  },
  {
    id: "stok",
    label: "stok > 0",
    lines: [7, 8],
    note: "Bila stok nol → cetak \"Maaf, stok buku habis.\"",
  },
  {
    id: "belum",
    label: "¬sudahDipinjam",
    lines: [9, 10],
    note: "Bila sudah ada di pinjaman kartu → cetak \"Kamu sedang meminjam buku ini.\"",
  },
  {
    id: "kuota",
    label: "jumlahPinjaman < 3",
    lines: [11, 12],
    note: "Bila sudah 3 buku → cetak \"Maksimal meminjam 3 buku.\"",
  },
];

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
  const [hoveredPredicate, setHoveredPredicate] = useState<string | null>(null);
  const [pinnedPredicate, setPinnedPredicate] = useState<string | null>(null);

  const activeId = hoveredPredicate ?? pinnedPredicate;
  const activePredicate = LOGIC_PREDICATES.find((item) => item.id === activeId) ?? null;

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
                role="group"
                aria-label="Rumus logika peminjaman interaktif. Pilih predikat untuk menyorot baris kode Python terkait."
              >
                <div className="concept-formula__expr">
                  {LOGIC_PREDICATES.map((item, index) => {
                    const isActive = activeId === item.id;
                    const connector = index === 0 ? null : index === 1 ? "⇔" : "∧";
                    return (
                      <Fragment key={item.id}>
                        {connector ? (
                          <span className="logic-op" aria-hidden="true">
                            {connector}
                          </span>
                        ) : null}
                        <button
                          type="button"
                          className="logic-token"
                          data-active={isActive ? "true" : "false"}
                          aria-pressed={pinnedPredicate === item.id}
                          onMouseEnter={() => setHoveredPredicate(item.id)}
                          onMouseLeave={() => setHoveredPredicate(null)}
                          onFocus={() => setHoveredPredicate(item.id)}
                          onBlur={() => setHoveredPredicate(null)}
                          onClick={() =>
                            setPinnedPredicate((prev) => (prev === item.id ? null : item.id))
                          }
                        >
                          {item.label}
                        </button>
                      </Fragment>
                    );
                  })}
                </div>
                <p className="concept-formula__hint" aria-live="polite">
                  {activePredicate
                    ? activePredicate.note
                    : "Arahkan kursor atau ketuk salah satu syarat untuk menyorot baris kodenya."}
                </p>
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
                <PythonIcon />
                Manual resmi Python
              </a>
            </div>
            <div className="concept-row__code">
              <CodeBlock
                code={LOGIKA_PINJAM}
                highlightedLines={activePredicate?.lines}
              />
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
