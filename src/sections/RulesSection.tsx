import { MAKS_PINJAM } from "../data/library-seed";
import { messages } from "../data/messages";
import { PageContainer } from "../components/layout/PageContainer";
import { RuleList, type RuleRow } from "../components/ui/RuleList";
import { SectionHeading } from "../components/ui/SectionHeading";

const pinjamRows: readonly RuleRow[] = [
  { urutan: 1, pemeriksaan: "ID buku bukan angka", pesan: messages.idNotNumber },
  { urutan: 2, pemeriksaan: "ID buku tidak ditemukan", pesan: messages.bookNotFound },
  { urutan: 3, pemeriksaan: "Stok buku habis", pesan: messages.outOfStock },
  {
    urutan: 4,
    pemeriksaan: "Anggota sudah meminjam buku yang sama",
    pesan: messages.alreadyBorrowed,
  },
  {
    urutan: 5,
    pemeriksaan: `Anggota sudah meminjam ${MAKS_PINJAM} buku`,
    pesan: messages.maxBorrow(MAKS_PINJAM),
  },
];

const daftarRows: readonly RuleRow[] = [
  {
    urutan: 1,
    pemeriksaan: "Nama lengkap atau nama panggilan kosong",
    pesan: messages.emptyName,
  },
  {
    urutan: 2,
    pemeriksaan: "Nama sama dengan kata terlarang",
    pesan: messages.forbiddenName,
  },
  {
    urutan: 3,
    pemeriksaan: "Nama sudah digunakan akun lain",
    pesan: messages.duplicateName,
  },
];

export function RulesSection() {
  return (
    <section id="aturan" aria-labelledby="aturan-heading" className="section-y">
      <PageContainer>
        <SectionHeading
          id="aturan-heading"
          nomor="02"
          label="Aturan"
          lines={["ATURAN YANG DIPERIKSA", "PROGRAM"]}
          intro="Saat meminjam, program memeriksa kondisi secara berurutan. Pemeriksaan pertama yang gagal menghentikan proses, jadi urutan menentukan pesan mana yang muncul. Pendaftaran akun juga diperiksa berurutan dengan cara yang sama."
        />

        <div className="rules-layout" data-reveal>
          <RuleList
            title="Aturan peminjaman"
            intro="Berlaku saat memilih menu Pinjam buku."
            rows={pinjamRows}
            ariaLabel="Daftar aturan peminjaman"
          />
          <RuleList
            title="Aturan pendaftaran akun"
            intro="Berlaku setelah nama lengkap dan nama panggilan dimasukkan."
            rows={daftarRows}
            ariaLabel="Daftar aturan pendaftaran akun"
          />
        </div>
      </PageContainer>
    </section>
  );
}
