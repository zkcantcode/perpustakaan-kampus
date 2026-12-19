<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0F6675&height=120&section=header&reversal=true&animation=fadeIn" alt="" />

<h1 align="center">Perpustakaan Kampus</h1>

<p align="center">
  Website presentasi interaktif untuk program Python Kelompok 04,<br>
  lengkap dengan Live Preview yang menjalankan engine di browser, tanpa backend.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/Deploy-Cloudflare_Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white" alt="Cloudflare Pages" />
</p>

<p align="center">
  <a href="#ringkasan">Ringkasan</a> ·
  <a href="#isi-halaman">Isi halaman</a> ·
  <a href="#fitur-interaktif">Fitur</a> ·
  <a href="#teknologi">Teknologi</a> ·
  <a href="#menjalankan">Menjalankan</a> ·
  <a href="#engine-dan-golden-test">Engine</a> ·
  <a href="#struktur-folder">Struktur</a> ·
  <a href="#deployment">Deployment</a> ·
  <a href="#catatan-penting">Catatan</a>
</p>

---

## Ringkasan

Proyek **Perpustakaan Kampus** adalah program Python Kelompok 04 untuk mata kuliah Matematika Diskrit, Program Studi Teknologi Informasi. Repositori ini berisi website presentasinya: sebuah static single-page application yang mengikuti arsitektur `BLUEPRINT.md` v2.0, dengan redesign visual Swiss / technical grid (Blueprint 5.0).

> [!NOTE]
> **Tidak ada backend, database, autentikasi, maupun `sessionStorage`.** Satu-satunya penyimpanan browser adalah preferensi tema di `localStorage`. Data simulasi hanya hidup di memori halaman dan kembali ke kondisi awal saat dimuat ulang.

| | |
|:--|:--|
| **Live Preview** | Simulasi program di browser memakai engine TypeScript murni, tanpa menjalankan Python |
| **Code Viewer** | Source asli `perpustakaan.py` dengan syntax highlighting Shiki dan tombol Salin |
| **Golden test** | Perilaku engine diverifikasi terhadap keluaran program Python yang sebenarnya |
| **Tema** | Terang dan gelap, palet Swiss monokrom dengan satu aksen |
| **Aksesibel** | Terminal berperan `log`, animasi mati pada `prefers-reduced-motion` |

---

## Isi halaman

| # | Section | Isi |
|:-:|:--|:--|
| 1 | **Header** | Wordmark logo dan nama proyek, navigasi desktop (`>=900px`) dengan indikator aksen untuk section aktif, toggle tema (ikut sistem, terang, gelap), tombol Live Preview, dan dropdown menu mobile kaca buram (*frosted glass*) dengan animasi buka/tutup halus serta penutupan klik luar |
| 2 | **Hero** | Headline uppercase dua baris, aksi utama, kartu terminal berisi tabel katalog dari `formatBookTable` yang sama dengan Live Preview, dan ticker ringkasan data program |
| 3 | **Cara kerja** | Empat langkah berurutan (masuk, cari, pinjam, kembalikan) dengan tab vertikal di desktop (`>=900px`), navigasi lompat di mobile, dan jendela terminal berisi keluaran asli engine |
| 4 | **Aturan** | Daftar kartu urutan pemeriksaan peminjaman dan pendaftaran akun, dengan pesan verbatim dari program sebagai chip mono |
| 5 | **Konsep** | Fungsi, relasi, dan logika di balik kode, dengan blok kode asli `perpustakaan.py` (Shiki + tombol Salin) dan tautan ke manual resmi Python |
| 6 | **Proyek utama** | Transkrip sesi terminal (dihasilkan engine) dengan status READY dan tombol **Putar ulang**, deskripsi, grid meta, chip tag, accordion **Lihat ringkasan**, serta aksi Lihat kode / Coba Live Preview |
| 7 | **Anggota** | Grid kartu 5 anggota Kelompok 04 (data di `src/data/members.ts`) |
| 8 | **Terima kasih & footer** | Section penutup kontras terbalik, tombol kembali ke atas melayang (`BackToTop`), dan footer mono |

---

## Fitur interaktif

### Code Viewer

Modal dengan tab **Kode** dan **Live Preview**. File explorer hanya berisi `perpustakaan.py`, dengan syntax highlighting Shiki bertema kustom, nomor baris, penanda fungsi dan konstanta penting, serta tombol **Salin kode**. Source code diambil langsung dari `public/source/perpustakaan.py`.

### Live Preview

Simulasi program di browser memakai engine TypeScript murni (`src/lib/library-engine.ts`), tanpa menjalankan Python.

- **Terminal** dengan `role="log"` dan `aria-live="polite"`
- **Panel Data** berisi stok buku dan pinjaman per kartu
- **Aksi cepat** per tahap, dan tombol **Mulai dari awal**
- Di mobile, Terminal dan Data menjadi dua tab

### Ringkasan proyek

Accordion **Lihat ringkasan** di section Proyek berisi tujuan, fitur, aturan, struktur data, dan alur program.

### Tema terang/gelap

Palet Swiss monokrom dengan satu aksen (bg, ink, muted, line, accent) lewat CSS variables. Kunjungan pertama mengikuti `prefers-color-scheme`. Pilihan manual disimpan ke `localStorage` dengan try/catch.

<details>
<summary><b>Animasi interaksi</b></summary>
<br>

| Elemen | Perilaku |
|:--|:--|
| **Reveal section** | Sekali saat masuk viewport: fade + geser 14px, 380ms |
| **Hover kartu, sel, dan tombol** | Inversi warna penuh. Tombol aktif memakai aksen |
| **Indikator tab** | Tab Kode/Live Preview dan tab mobile Terminal/Data meluncur |
| **Dropdown menu mobile** | Terbuka dan tertutup halus dengan stagger ringan |
| **Cara kerja, Data, Terminal** | Pergantian langkah, sorotan stok di panel Data (650ms), entri baris terminal baru, chip aksi cepat, dan tombol **Putar ulang** transkrip |

> [!TIP]
> Semua animasi dinonaktifkan pada `prefers-reduced-motion`.

</details>

---

## Teknologi

| Lapisan | Pilihan |
|:--|:--|
| **Framework** | React 19 + TypeScript + Vite |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) dengan token via CSS variables |
| **Ikon** | Lucide React (ikon fungsional saja) |
| **Syntax highlighting** | Shiki 4, dimuat lazy lewat dynamic import saat Code Viewer pertama dibuka |
| **Font** | `@fontsource-variable/archivo` varian `wdth` (weight + width variable) dan `@fontsource-variable/jetbrains-mono` (label, kode, NIM, terminal), keduanya lokal |
| **Testing** | Vitest untuk test engine dan golden test |
| **Linting** | ESLint + TypeScript ESLint |

---

## Menjalankan

Butuh **Node.js 20+** dan npm.

```bash
npm install
npm run dev      # server pengembangan Vite
npm run build    # cek tipe + production build ke dist/
npm run preview  # pratinjau hasil build
npm test         # Vitest: unit test engine + golden test
npm run lint     # ESLint
```

---

## Engine dan golden test

`src/lib/library-engine.ts` adalah fungsi murni (`createSession`, `step`, `getPrompt`, `findCard`, `formatBookTable`, `runScript`) yang meniru perilaku `perpustakaan.py`, termasuk hal-hal yang mungkin tidak disengaja (lihat Blueprint 4.2). Engine tidak mengimpor React dan tidak menyentuh DOM.

```mermaid
flowchart LR
    PY["perpustakaan.py<br/>sumber asli"] -->|"npm run fixtures<br/>(butuh Python 3)"| FX[("src/test/fixtures/<br/>di-commit")]
    ENG["library-engine.ts<br/>fungsi murni"] --> GT{"golden.test.ts"}
    FX --> GT
    GT --> OK["Engine sama dengan Python"]
```

Kesesuaian dengan Python dijaga oleh `src/test/golden.test.ts`. Fixture di `src/test/fixtures/` dibuat dengan menjalankan program Python asli:

```bash
npm run fixtures
```

> [!IMPORTANT]
> Perintah itu membutuhkan Python 3 lokal dan hanya perlu dijalankan bila `perpustakaan.py` berubah. Fixture sudah di-commit, sehingga `npm test`, `npm run lint`, dan `npm run build` **tidak membutuhkan Python**.

### Bila `perpustakaan.py` diubah

Perbarui semua berkas berikut dalam perubahan yang sama:

| Berkas | Peran |
|:--|:--|
| `public/source/perpustakaan.py` | Salinan source yang ditampilkan di Code Viewer |
| `src/data/library-seed.ts` | Data awal simulasi |
| `src/data/messages.ts` | Semua teks keluaran program |
| `src/lib/library-engine.ts` | Engine yang meniru program |
| `src/test/fixtures/` | Fixture, dibuat ulang dengan `npm run fixtures` |
| `src/test/` | Unit test dan golden test |

---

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

---

## Deployment

Build menghasilkan situs statis di folder `dist/`, di-deploy lewat **Cloudflare Pages**.

1. Buat repositori GitHub `perpustakaan-web` dan push branch `main`.
2. Di Cloudflare Pages, hubungkan repositori tersebut.
3. Atur **Framework preset** ke Vite (atau None), **build command** ke `npm run build`, dan **output directory** ke `dist`.
4. Deploy. Cloudflare menjalankan build tanpa Python karena fixture sudah di-commit.

---

## Catatan penting

> [!IMPORTANT]
> **Teks keluaran program tidak boleh ditulis ulang di komponen.** Semuanya berasal dari `src/data/messages.ts` dan dirender lewat engine.

> [!WARNING]
> **Jangan menambah fitur atau data yang tidak ada di `perpustakaan.py`** (tenggat, denda, sampul, ISBN, reservasi, dan sebagainya). Website harus mencerminkan program, bukan melampauinya.

> [!CAUTION]
> Palet warna dan motion mengikuti `BLUEPRINT.md` 5.0 (Swiss/technical grid). **Jangan mengembalikan pasangan warna lama** atau menambah animasi dekoratif berulang.

> [!NOTE]
> - Nama dan NIM anggota hanya diubah di `src/data/members.ts`. Jumlah anggota di heading dan intro dihitung otomatis.
> - `BLUEPRINT.md` adalah sumber kebenaran desain dan teknis.

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0F6675&height=120&section=footer&animation=fadeIn" alt="" />
