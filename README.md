# Perpustakaan Kampus — Website Presentasi

Website presentasi interaktif untuk proyek **Perpustakaan Kampus**, program Python
Kelompok 04 mata kuliah Matematika Diskrit (Program Studi Teknologi Informasi).
Dibangun sebagai static single-page application mengikuti arsitektur `BLUEPRINT.md`
v2.0 dengan redesign visual Swiss / technical grid (Blueprint 5.0).

## Isi halaman

1. **Header** — wordmark logo + nama proyek, navigasi desktop (`>=900px`) dengan
   indikator aksen untuk section aktif, toggle tema (ikut sistem, terang, gelap),
   tombol Live Preview, dan dropdown menu mobile kaca buram (*frosted glass*) dengan
   animasi buka/tutup halus serta penutupan klik luar.
2. **Hero** — headline uppercase dua baris, aksi utama, kartu terminal berisi tabel
   katalog dari `formatBookTable` yang sama dengan Live Preview, dan ticker ringkasan
   data program.
3. **Cara kerja** — empat langkah berurutan (masuk, cari, pinjam, kembalikan) dengan
   tab vertikal di desktop (`>=900px`), navigasi lompat di mobile, dan jendela
   terminal berisi keluaran asli engine.
4. **Aturan** — daftar kartu urutan pemeriksaan peminjaman dan pendaftaran akun
   dengan pesan verbatim dari program sebagai chip mono.
5. **Konsep** — fungsi, relasi, dan logika di balik kode, dengan blok kode asli
   `perpustakaan.py` (Shiki + tombol Salin) dan tautan ke manual resmi Python.
6. **Proyek utama** — transkrip sesi terminal (dihasilkan engine) dengan status READY
   dan tombol **Putar ulang**, deskripsi, grid meta, chip tag, accordion **Lihat
   ringkasan**, serta aksi Lihat kode / Coba Live Preview.
7. **Anggota** — grid kartu 5 anggota Kelompok 04 (data di `src/data/members.ts`).
8. **Terima kasih & footer** — section penutup kontras terbalik, tombol kembali ke
   atas melayang (`BackToTop`), dan footer mono.

## Fitur interaktif

- **Code Viewer** — modal dengan tab **Kode** dan **Live Preview**, file explorer yang
  hanya berisi `perpustakaan.py`, syntax highlighting Shiki dengan tema kustom, nomor
  baris, penanda fungsi/konstanta penting, dan tombol **Salin kode**.
  Source code diambil langsung dari `public/source/perpustakaan.py`.
- **Live Preview** — simulasi program di browser memakai engine TypeScript murni
  (`src/lib/library-engine.ts`), tanpa menjalankan Python. Terminal (`role="log"`,
  `aria-live="polite"`), panel Data (stok buku dan pinjaman per kartu), aksi cepat per
  tahap, dan tombol **Mulai dari awal**. Di mobile, Terminal dan Data menjadi dua tab.
- **Ringkasan proyek** — accordion **Lihat ringkasan** di section Proyek berisi
  tujuan, fitur, aturan, struktur data, dan alur program.
- **Tema terang/gelap** — palet Swiss monokrom + satu aksen (bg, ink, muted, line,
  accent) lewat CSS variables. Kunjungan pertama mengikuti `prefers-color-scheme`; pilihan manual
  disimpan ke `localStorage` dengan try/catch.

### Animasi interaksi

- Reveal sekali saat section masuk viewport (fade + geser 14px, 380ms).
- Hover kartu/sel dan tombol: inversi warna penuh; tombol aktif memakai aksen.
- Indikator tab Kode/Live Preview dan tab mobile Terminal/Data meluncur; dropdown
  menu mobile terbuka/tertutup halus dengan stagger ringan.
- Pergantian langkah Cara kerja, sorotan stok di panel Data (650ms), entri baris
  terminal baru, chip aksi cepat, dan tombol **Putar ulang** transkrip.
- Semua animasi dinonaktifkan pada `prefers-reduced-motion`.

Tidak ada backend, database, autentikasi, atau `sessionStorage`. Satu-satunya
penyimpanan browser adalah preferensi tema di `localStorage`; data simulasi hanya
hidup di memori halaman dan kembali ke kondisi awal saat dimuat ulang.

## Teknologi

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`) dengan token via CSS variables
- Lucide React (ikon fungsional saja)
- Shiki 4 (dimuat lazy lewat dynamic import saat Code Viewer pertama dibuka)
- Font lokal `@fontsource-variable/archivo` varian `wdth` (weight + width variable) dan
  `@fontsource-variable/jetbrains-mono` (label, kode, NIM, terminal)
- Vitest untuk test engine dan golden test
- ESLint + TypeScript ESLint

## Menjalankan

Butuh Node.js 20+ dan npm.

```bash
npm install
npm run dev      # server pengembangan Vite
npm run build    # cek tipe + production build ke dist/
npm run preview  # pratinjau hasil build
npm test         # Vitest: unit test engine + golden test
npm run lint     # ESLint
```

## Engine dan golden test

`src/lib/library-engine.ts` adalah fungsi murni (`createSession`, `step`, `getPrompt`,
`findCard`, `formatBookTable`, `runScript`) yang meniru perilaku `perpustakaan.py`,
termasuk hal-hal yang mungkin tidak disengaja (lihat Blueprint 4.2). Engine tidak
mengimpor React dan tidak menyentuh DOM.

Kesesuaian dengan Python dijaga oleh `src/test/golden.test.ts`. Fixture di
`src/test/fixtures/` dibuat dengan menjalankan program Python asli:

```bash
npm run fixtures
```

Perintah itu membutuhkan Python 3 lokal dan hanya perlu dijalankan bila
`perpustakaan.py` berubah. Fixture sudah di-commit, sehingga `npm test`, `npm run
lint`, dan `npm run build` tidak membutuhkan Python.

Bila `perpustakaan.py` diubah, perbarui dalam perubahan yang sama:
`public/source/perpustakaan.py`, `src/data/library-seed.ts`, `src/data/messages.ts`,
engine, fixture, dan test.

## Struktur folder

```text
public/
  icon-dark.webp              # ikon header & favicon tema gelap
  icon-light.webp             # ikon header & favicon tema terang
  og-image.png
  source/perpustakaan.py      # salinan asli source code program
scripts/
  make-fixtures.py            # pembuat fixture golden test dari Python
src/
  app/App.tsx                 # komposisi halaman + state viewer/ringkasan
  components/layout/          # header, footer, container, theme toggle
  components/ui/              # button, heading, tabel, dialog, exchange terminal
  data/                       # project, members, seed, messages, navigation, flow
  features/catalog-card/      # Kartu Katalog hero
  features/code-viewer/       # modal Code Viewer, editor, file explorer
  features/live-preview/      # Live Preview, Terminal, Data panel, quick actions
  features/project-showcase/  # transkrip terminal showcase (Proyek utama)
  features/project-summary/   # konten ringkasan proyek (accordion)
  hooks/                      # useTheme, useActiveSection
  lib/                        # library-engine, clipboard, python-highlighter
  sections/                   # tujuh bagian halaman
  styles/                     # tokens.css, globals.css, animations.css
  test/                       # unit test, golden test, fixtures
```

## Deployment (Cloudflare Pages)

Build menghasilkan situs statis di folder `dist/`.

1. Buat repositori GitHub `perpustakaan-web` dan push branch `main`.
2. Di Cloudflare Pages, hubungkan repositori tersebut.
3. Framework preset: Vite (atau None), build command `npm run build`, output
   directory `dist`.
4. Deploy. Cloudflare menjalankan build tanpa Python karena fixture sudah di-commit.

## Catatan penting

- Semua teks keluaran program berasal dari `src/data/messages.ts` dan dirender lewat
  engine; jangan menulis ulang pesan program di komponen.
- Jangan menambah fitur atau data yang tidak ada di `perpustakaan.py` (tenggat, denda,
  sampul, ISBN, reservasi, dsb.).
- Palet warna dan motion mengikuti `BLUEPRINT.md` 5.0 (Swiss/technical grid);
  jangan mengembalikan pasangan warna lama atau menambah animasi dekoratif berulang.
- Nama dan NIM anggota hanya diubah di `src/data/members.ts`; jumlah anggota di heading
  dan intro dihitung otomatis.
- `BLUEPRINT.md` adalah sumber kebenaran desain dan teknis.
