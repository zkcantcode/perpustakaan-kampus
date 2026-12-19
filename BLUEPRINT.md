# PERPUSTAKAAN KAMPUS WEBSITE
## Project Blueprint 5.0

**Project:** Perpustakaan Kampus — Sistem Peminjaman Buku Berbasis Python (CLI)  
**Project Type:** Interactive Project Presentation Website  
**Academic Context:** Matematika Diskrit  
**Group:** Kelompok 04  
**Year:** 2026  
**Blueprint Version:** 5.0 (Redesign Swiss / technical grid)  
**Status:** Implemented

> **Catatan perubahan dari 4.0.** Atas permintaan pemilik proyek, tampilan dirombak total dari neo-brutalist editorial menjadi Swiss / International Typographic Style + technical grid: monokrom + satu aksen cyan/biru, font Archivo variable (sumbu `wdth` + `wght`) + JetBrains Mono, frame garis 1px, grid sel `gap: 1px`, sudut 0, tanpa shadow/rotasi/pastel/dot-grid, inversi warna pada hover, header baris kotak 56px, dan animasi naik dari masker pada hero. Engine, pesan program, data anggota, fixture, dan penyimpanan preferensi tema tidak berubah.

> **Catatan perubahan dari 3.0.** Atas permintaan pemilik proyek, tampilan dirombak total menjadi neo-brutalist editorial bergaya kertas + sticky note + papan proyek: palet paper/ink/biru/lime/coral, font Space Grotesk + DM Sans + JetBrains Mono (Literata dihapus), sudut hampir kotak, shadow keras tanpa blur, dot-grid paper, eyebrow bernomor, kartu anggota grid, ringkasan sebagai accordion, dan preferensi tema disimpan ke `localStorage` dengan try/catch. Engine, pesan program, data anggota, fixture, dan aturan tanpa penyimpanan data simulasi tidak berubah.

> **Catatan perubahan dari 2.0.** Atas permintaan pemilik proyek, sistem palet warna dirombak total menjadi **Kobalt & Jingga** dan interaksi diperkaya agar terasa hidup. Arsitektur teknis, kesetiaan pada `perpustakaan.py`, aturan anti-slop, aksesibilitas, dan larangan penyimpanan tetap dipertahankan. Data anggota Kelompok 01 diperbarui di `src/data/members.ts` (5 anggota). Bagian 2.3, 2.6, 2.9, 3.1, 3.3, 3.6, 3.8, dan 5 telah disesuaikan dengan implementasi.

> **Catatan perubahan dari 1.0.** Konsep proyek diganti dari ECOSMART (pemilahan sampah) menjadi sistem perpustakaan. Arsitektur teknis (static single-page, React + Vite, Code Viewer, Live Preview) dipertahankan. Design system diganti total karena identitas visual lama (hijau hutan + lime, label mono kapital, penomoran per section) tidak lagi relevan dan termasuk pola desain generik.

---

# 01. PROJECT OVERVIEW

## 1.1 Project Background

Website ini adalah website presentasi interaktif untuk memperkenalkan **Perpustakaan Kampus**, sebuah program Python berbasis terminal (CLI) untuk mengelola peminjaman buku. Program ditulis dalam satu file, `perpustakaan.py`.

Yang dilakukan program (semua berasal dari source code asli):

- **Masuk.** Anggota masuk dengan ID kartu (contoh `KARTU001`), nama lengkap, atau nama panggilan. Petugas (`ADMIN001`) hanya bisa masuk lewat ID kartu, bukan lewat nama.
- **Daftar akun.** Pengguna baru memasukkan nama lengkap dan nama panggilan, lalu menerima ID kartu berikutnya (`KARTU006`, dan seterusnya) dan langsung masuk.
- **Cari buku.** Pencarian judul berdasarkan potongan kata, tidak peka huruf besar/kecil. Kolom kosong menampilkan semua buku dalam tabel teks.
- **Pinjam buku.** Maksimal 3 buku per anggota, stok berkurang satu per peminjaman.
- **Pinjaman saya** dan **Kembalikan buku.** Stok bertambah kembali saat buku dikembalikan.
- **Fitur petugas.** Menambah buku baru dan melihat semua pinjaman seluruh anggota.

Data awal program: 5 judul buku (stok 3, 2, 2, 1, 4), 1 kartu petugas, dan 5 kartu anggota. Semua data hanya hidup di memori selama program berjalan.

Website bukan aplikasi perpustakaan sungguhan. Fokusnya menyampaikan proyek, memperlihatkan source code dan cara kerjanya, serta membiarkan pengunjung mencoba program langsung di browser.

## 1.2 Project Goals

1. Memperkenalkan proyek Perpustakaan Kampus dan masalah yang diselesaikannya.
2. Menjelaskan alur penggunaan program dari masuk sampai mengembalikan buku.
3. Menjelaskan aturan yang diperiksa program saat meminjam dan mendaftar.
4. Menghubungkan implementasi dengan konsep Matematika Diskrit (fungsi, relasi, logika).
5. Memperlihatkan source code Python asli secara interaktif.
6. Menyediakan Live Preview yang berperilaku sama dengan program Python.
7. Memperkenalkan seluruh anggota kelompok.

## 1.3 Target Audience

- Dosen pengampu mata kuliah.
- Mahasiswa dan teman satu kelas.
- Pengunjung lain yang ingin mengetahui proyek.

## 1.4 Product Scope

**In Scope**
- Single-page presentation website.
- Informasi proyek dan anggota kelompok.
- Interactive Code Viewer dengan Python syntax highlighting.
- Live Preview yang meniru program Python.
- Copy Code.
- Mode terang dan gelap.
- Responsive navigation.
- Static deployment.

**Out of Scope untuk v2.0**
- User authentication sungguhan, admin dashboard, backend API, database.
- Penyimpanan data pinjaman antar sesi.
- Python execution server.
- Content Management System.
- Fitur yang **tidak ada** di program Python: tenggat pengembalian, denda, reservasi, sampul buku, ISBN, penulis, rating, kategori. Website tidak boleh menampilkannya, bahkan sebagai dekorasi.

## 1.5 Core Design Philosophy

Tiga karakter utama:

- **Setia pada program.** Setiap angka, pesan, dan tabel yang tampil di website harus identik dengan yang dihasilkan `perpustakaan.py`. Tidak ada data atau fitur karangan.
- **Tenang.** Satu elemen visual yang berani, sisanya disiplin dan sunyi. Tipografi membawa kepribadian halaman.
- **Khas perpustakaan.** Bahasa visualnya diambil dari benda nyata di perpustakaan: kartu katalog, kartu anggota, buku induk. Bukan ikon buku, bukan tumpukan buku 3D, bukan foto stok.

---

# 02. DESIGN SYSTEM & VISUAL DIRECTION

## 2.1 Design Direction

**Kartu Katalog.** Arah desain: *library catalog card × typeset reference book*.

Alasan arah ini spesifik untuk proyek:

- Program sendiri memakai istilah **kartu** (ID Kartu, `KARTU001`) sebagai identitas anggota.
- Keluaran utama program adalah **tabel teks** (ID, Judul, Stok). Tabel itu bisa dicetak apa adanya di atas kartu katalog.
- Buku induk (daftar anggota) dan kartu katalog adalah bentuk dokumen yang sudah dikenal semua orang yang pernah masuk perpustakaan.

Uji kespesifikan: jika kata "perpustakaan" diganti produk lain dan desain tetap cocok, desain itu generik dan harus diperbaiki.

Karakter visual:

- Tipografi serif yang nyaman dibaca sebagai elemen utama.
- Rata kiri di seluruh halaman. Tidak ada paragraf rata tengah.
- Satu objek yang memorable: **Kartu Katalog** di hero.
- Hierarki dibangun dengan tingkat permukaan (surface), bukan dengan border di mana-mana.
- Garis hanya dipakai bila membawa informasi: garis kartu, garis tabel, garis aturan.

## 2.2 Anti AI-Slop Design Rules

Elemen yang **dilarang**:

1. Gradient sebagai dekorasi, glassmorphism, floating blobs, glowing circle.
2. Ilustrasi 3D generik, stok foto, emoji buku, ikon tumpukan buku, rak buku vektor generik.
3. Konten dipecah menjadi kartu membulat yang identik dengan shadow abu-abu yang sama.
4. Label kecil kapital berjarak lebar di atas setiap heading (eyebrow).
5. Penomoran `01 / 02 / 03` pada hal yang bukan urutan. Penomoran hanya boleh untuk langkah berurutan (Cara kerja) dan urutan pemeriksaan (Aturan).
6. Satu kata di headline diberi warna atau italic berbeda.
7. Font monospace untuk label dekoratif. Monospace hanya untuk keluaran terminal dan source code.
8. Label berformat `KATA — fragmen`, metadata dengan titik tengah `A · B · C`, dan panah `→` di setiap tombol.
9. Fade-and-slide-up pada setiap section dan hover-lift pada setiap kartu.
10. Palet default AI: krem + terakota, atau hitam pekat + hijau/lime neon. Palet ECOSMART 1.0 (hijau hutan + lime) juga dihapus.
11. Ikon dan badge dekoratif tanpa fungsi.

Prinsip pengganti:

- Layout berbeda untuk setiap section sesuai bentuk isinya (urutan, tabel, rumus, daftar).
- Elemen grafis berasal dari konten nyata proyek (tabel buku, transkrip sesi, potongan kode).
- Animasi hanya untuk menjawab aksi pengguna, kecuali satu entrance hero.

**Uji sebelum merge:** (1) Buang satu elemen dekoratif. Jika halaman tetap utuh, elemen itu memang tidak diperlukan. (2) Buka halaman dengan mata disipitkan: harus ada satu fokus jelas (kartu katalog), bukan lima.

## 2.3 Color Palette — Swiss / Technical Grid

Dua tema dengan nama token yang sama: dark (default mengikuti sistem) dan light. Hanya bg, ink, muted, line, dan satu aksen.

| Token | Dark | Light | Penggunaan |
|---|---|---|---|
| `bg` | #0B0C0E | #F1F1EC | Latar utama |
| `ink` | #ECECE6 | #0D0E11 | Teks utama, border, latar inversi |
| `muted` | #9B9DA6 | #575963 | Teks sekunder, label |
| `line` | #2A2C32 | #C4C4BB | Garis frame, grid, pemisah |
| `accent` | #6FE3FF | #0B4FE0 | Satu-satunya aksen: heading baris 2, link aktif, fokus, tombol solid hero/header |
| `on-accent` | #06090B | #FFFFFF | Teks di atas aksen |
| `header-bg` | rgba(11,12,14,.9) | rgba(241,241,236,.92) | Header sticky dengan blur |

Permukaan terminal/kode selalu gelap di kedua tema (`#0D0F12`). Bagian penutup memakai latar `ink` terbalik dengan token aksen khusus (`--closing-accent`) yang selalu kontras terhadap latar terbalik di tema mana pun.

### Aturan penggunaan warna

- Status di terminal dibedakan lewat prefiks/bobot/aksen, bukan warna baru: pesan error salin memakai prefiks `×` dan bobot tebal; "Habis" selalu teks tebal.
- Semua pasangan teks/latar lolos WCAG AA di kedua tema (audit elemen teks: tidak ada kegagalan; rasio terendah teks kecil ±5,5:1).

## 2.4 Typography

Dua keluarga huruf lokal, peran jelas.

**Archivo (variable, sumbu `wdth` + `wght`)** — seluruh antarmuka. Judul: bobot 800, uppercase, `letter-spacing` -0.03 s.d. -0.035em, `font-stretch` 112–118% agar terkesan futuristik. Isi: bobot 400–500, line-height 1.5.

**JetBrains Mono (variable)** — label, indeks section (`01 / CARA KERJA`), metadata, tag, NIM, nama file, dan semua kode. Ukuran kecil (±0.74rem), uppercase, `letter-spacing` .06em.

### Aturan tipografi

- H1 hero `clamp(2rem, 8.6vw, 7.2rem)` uppercase; kata kunci "SATU TERMINAL" memakai `--accent` polos (tidak ada highlighter).
- H2 section uppercase dua baris: baris 1 `ink`, baris 2 `--accent`. Skala H2 dibatasi agar kata terpanjang (mis. "MENGEMBALIKAN", "PERHATIANNYA.") selalu muat mulai 375px.
- Eyebrow mono berformat `01 / CARA KERJA` dengan kotak aksen 10px.
- Body 16–18px, lebar baca maksimal ~62ch.
- Gunakan angka tabular (`font-variant-numeric: tabular-nums`) pada stok, ID, NIM, dan tabel.

### Typography Hierarchy

| Elemen | Desktop | Mobile |
|---|---|---|
| Hero heading | sampai ±86px | 44px |
| Section heading | sampai ±64px | 36px |
| Subheading | 22–28px | 20–24px |
| Body | 17–18px | 16–17px |
| Teks kecil / caption | 14px | 13–14px |
| Terminal dan kode | 13–14px | 12–13px |

Gunakan fluid typography (`clamp()`) agar transisi antar layar mulus.

## 2.5 Layout System

- Maximum content width: 1200px.
- Grid 12 kolom di desktop. Komposisi sengaja asimetris (mis. 5/7, 4/8), bukan selalu dua kolom sama besar.
- Desktop horizontal padding: 48–64px. Tablet: 32px. Mobile: 20px.
- Section vertical spacing: 96–128px desktop, 64–88px mobile.
- Spacing scale kelipatan 4 atau 8px.
- Perataan: **rata kiri** untuk teks. Tabel dan angka mengikuti aturan tabel (angka rata kanan atau tengah kolom).

Border radius (dibedakan menurut hierarki, bukan satu nilai untuk semua):

- Kartu Katalog: 3–4px (sudut hampir tajam seperti kartu kertas).
- Tombol dan input: 6px.
- Modal dan panel: 8px.
- Tidak ada bentuk pill.

Hierarki permukaan: `bg` → `surface` → `raised`. Pisahkan area dengan perbedaan permukaan terlebih dahulu. Border 1px hanya untuk input dan tabel.

## 2.6 Signature Element: Kartu Katalog

Satu-satunya elemen yang boleh "berani". Dipakai di hero.

Anatomi:

- Rasio 5:3 pada desktop dan tablet (kartu katalog asli berukuran 5 × 3 inci; pada tablet `max-width: 34rem`). Pada mobile tinggi mengikuti isi.
- Warna `card-paper` **kobalt** (#2B48DC) di kedua tema, teks `card-ink` putih, sudut 8px, bayangan kontak berwarna biru tua tipis. Tidak ada shadow tebal.
- **Garis judul jingga** (`card-accent`, #FFB27D) horizontal di bagian atas, seperti garis judul pada kartu katalog.
- Garis putih transparan (`card-rule`) horizontal mengikuti tinggi baris teks.
- **Lubang kartu** di tengah bawah berupa lingkaran yang memperlihatkan warna `bg` halaman, dengan cincin putih tipis.
- Isi: baris judul kartu dan tag "Katalog buku" (`card-muted`), lalu keluaran **asli** menu *Cari buku* (kolom pencarian kosong), dicetak dengan JetBrains Mono pada garis-garis kartu.
- Caption di bawah kartu menjelaskan sumber isinya, karena informasi ini berguna bagi pembaca.
- Pada mobile, ukuran font tabel menyesuaikan lebar viewport (`clamp(10px, 3.22vw, 13px)`) sehingga tabel 45 karakter muat tanpa scroll horizontal mulai lebar 320px.
- Pada perangkat berpenunjuk presisi (mouse) dan tanpa `prefers-reduced-motion`, kartu ikut miring halus mengikuti kursor (maksimal ±3.5°, transisi 200ms). Kemiringan diterapkan pada pembungkus terpisah agar tidak mengganggu animasi entrance.

Isi tabel dihasilkan oleh fungsi yang sama dengan Live Preview (`formatBookTable`), sehingga tidak bisa berbeda dari program.

## 2.7 Iconography

- Lucide React hanya untuk ikon fungsional: salin, tutup, menu, ganti tema, reset.
- Tidak ada ikon di depan judul section.
- Setiap ikon yang berdiri sendiri wajib punya label aksesibel.

## 2.8 Voice & Microcopy

Bahasa Indonesia, sentence case, kata kerja aktif, nama aksi konsisten.

| Konteks | Teks |
|---|---|
| Tombol utama hero | Coba Live Preview |
| Tombol sekunder hero | Lihat kode |
| Tombol salin | Salin kode |
| Setelah disalin | Tersalin |
| Gagal menyalin | Tidak bisa menyalin. Pilih kode lalu salin manual. |
| Reset simulasi | Mulai dari awal |
| Tab di viewer | Kode, Live Preview |

Pesan dalam Live Preview selalu **teks asli dari program Python**, tanpa disunting.

## 2.9 Catatan Keputusan Desain

- Hijau + lime (ECOSMART 1.0) dihapus karena identitas lama dan mendekati pola "gelap + aksen neon".
- Tidak memakai krem + terakota walau terasa "perpustakaan", karena itu palet default yang sering dipakai AI.
- Redesign 3.0 mengganti palet hijau-teal v2.0 dengan **Kobalt & Jingga**: kobalt vivid untuk kartu dan aksi, jingga apricot untuk aksen, navy gelap untuk editor dan penutup, serta permukaan netral beraroma periwinkle. Tetap menjauhi krem+terakota dan hitam+lime.
- Penomoran section dihapus. Penomoran dipertahankan hanya pada Cara kerja dan Aturan karena isinya memang berurutan; angka `01` pada wordmark adalah identitas Kelompok 01.
- Mode gelap ditambahkan sebagai bagian dari token system; preferensi tema disimpan ke `localStorage` dengan try/catch (dibaca skrip inline di `index.html` agar tidak ada flash). Ini satu-satunya penyimpanan browser; data simulasi tidak disimpan.

---

# 03. PAGE STRUCTURE

Single-page architecture dengan tujuh bagian. Tiap bagian punya bentuk layout berbeda sesuai isinya.

## 3.1 Global Header

**Layout:** horizontal, ringkas.

### Components

- Header baris kotak 56px: kotak aksen 14px + nama "PERPUSTAKAAN KAMPUS", nav bernomor mono (garis bawah aksen 2px untuk section aktif), spacer, toggle tema, dan tombol "Live Preview" berlatar aksen, dipisah garis vertikal 1px. Nav desktop tampil mulai 900px (bukan 700px) agar tidak overflow di 768px; di bawahnya menu mobile penuh dengan fokus terperangkap.
- Navigasi: Cara kerja, Aturan, Konsep, Proyek, Anggota.
- Tombol ganti tema (ikut sistem → terang → gelap) dengan ikon yang melakukan pop singkat saat berganti.

### Behavior

- Sticky, background solid `surface` (tanpa blur). Saat halaman digulir muncul border bawah dan bayangan tipis.
- Indikator section aktif berupa **pil `primary`** yang meluncur ke tautan aktif (diukur ulang lewat `ResizeObserver` dan `document.fonts.ready`); teks aktif memakai `on-primary`. Saat berada di hero atau penutup, pil tersembunyi.
- Garis kemajuan baca setebal 3px di tepi bawah header mengikuti posisi scroll (`--scroll-progress`), tanpa memicu render React.
- Smooth anchor navigation; `prefers-reduced-motion` mematikan transisi pil dan scroll halus.
- Mobile (<1024px): wordmark + tombol menu 44px. Menu terbuka sebagai panel di bawah header dengan tautan 48px yang masuk berurutan (stagger 38ms); `Escape` menutup menu dan mengembalikan fokus ke tombol menu.

## 3.2 Hero

**Headline:** Perpustakaan kampus, lewat satu terminal.

**Deskripsi:** "Program Python buatan Kelompok 04. Masuk dengan ID kartu atau nama, cari buku, pinjam sampai tiga, lalu kembalikan."

**CTA:** Coba Live Preview (primary, membuka viewer di tab Live Preview) dan Lihat kode (secondary, membuka viewer di tab Kode).

### Layout

Desktop (asimetris 5/7): teks di kiri, Kartu Katalog di kanan. Kartu boleh sedikit keluar dari container kanan (bleed) agar terasa sebagai benda, bukan widget.

```text
┌────────────────────────────────────────────────────────────┐
│ Perpustakaan Kampus  Cara kerja  Aturan  Konsep  Proyek  ◐ │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Perpustakaan kampus,         ┌───────────────────────────┐│
│  lewat satu terminal.         │━━━━━━━━━━━━━━━━━━━━━━━━━━━││ ← garis merah
│                               │ perpustakaan.py           ││
│  Program Python buatan        │ ────────────────────────  ││
│  Kelompok 01. Masuk dengan…   │ +------+---------+------+ ││
│                               │ |  ID  | Judul   | Stok | ││
│  [Coba Live Preview]          │ +------+---------+------+ ││
│  [Lihat kode]                 │ |  1   | Matema… |  3   | ││
│                               │ …                         ││
│                               │            ○              ││ ← lubang kartu
│                               └───────────────────────────┘│
│                               Keluaran menu Cari buku,      │
│                               kolom pencarian dikosongkan.  │
└────────────────────────────────────────────────────────────┘
```

Mobile: satu kolom. Headline, deskripsi, CTA, lalu kartu penuh lebar.

### Motion

Tidak ada entrance khusus selain reveal scroll ≤400ms. Kartu terminal di hero miring statis -2° di dalam panel sage, dengan tempelan coral miring yang melayang sangat pelan (±3px, loop panjang, mati pada reduced motion).

## 3.3 Cara kerja

**Heading:** Dari masuk sampai mengembalikan buku.

Bagian ini **berurutan**, jadi penomoran sah. Empat langkah, masing-masing dengan potongan keluaran terminal asli.

1. **Masuk.** Ketik ID kartu, nama lengkap, atau nama panggilan. Prompt: `Masukkan nama atau ID Kartu (ketik 'daftar' jika belum punya akun, 'keluar' untuk menutup):`
2. **Cari.** Ketik sebagian judul, atau kosongkan untuk melihat semua buku.
3. **Pinjam.** Masukkan ID buku. Stok berkurang satu, maksimal 3 buku per anggota.
4. **Kembalikan.** Pilih ID dari daftar pinjamanmu. Stok bertambah satu.

Catatan cabang: akun baru dibuat lewat `daftar`. Petugas (`ADMIN001`) mendapat dua menu tambahan: tambah buku dan lihat semua pinjaman.

### Layout

Desktop: rel timeline bernomor di kiri (sticky saat scroll) dengan pil langkah aktif berwarna `raised` dan badge nomor `primary`; kolom kanan berisi panel detail dengan cuplikan terminal. Pergantian langkah memicu animasi slide-fade singkat 260ms. Mobile (<1024px): navigasi lompat 2×2 (target 48px) dengan penanda langkah aktif yang mengikuti scroll; keempat langkah tetap ditumpuk dan dapat dilompati dengan smooth scroll (langsung tanpa animasi pada `prefers-reduced-motion`).

## 3.4 Aturan

**Heading:** Aturan yang diperiksa program.

Saat meminjam, program memeriksa kondisi **secara berurutan**. Pemeriksaan pertama yang gagal menghentikan proses. Urutan ini penting karena menentukan pesan mana yang muncul.

| Urutan | Pemeriksaan | Pesan jika gagal |
|---:|---|---|
| 1 | ID buku bukan angka | `ID harus berupa angka!` |
| 2 | ID buku tidak ditemukan | `Buku tidak ditemukan.` |
| 3 | Stok buku habis | `Maaf, stok buku habis.` |
| 4 | Anggota sudah meminjam buku yang sama | `Kamu sedang meminjam buku ini.` |
| 5 | Anggota sudah meminjam 3 buku | `Maksimal meminjam 3 buku.` |

Aturan pendaftaran akun (berurutan juga):

| Urutan | Pemeriksaan | Pesan jika gagal |
|---:|---|---|
| 1 | Nama lengkap atau nama panggilan kosong | `Nama lengkap dan nama panggilan tidak boleh kosong!` |
| 2 | Nama sama dengan kata terlarang | `Nama itu tidak boleh dipakai.` |
| 3 | Nama sudah digunakan akun lain | `Nama lengkap atau nama panggilan sudah terdaftar.` |

### Layout

Tata letak seperti lembar peraturan yang ditempel: tabel bergaya buku (garis horizontal tipis, tanpa kartu), di samping teks pengantar. Tabel boleh scroll horizontal di dalam kontainernya pada layar kecil.

## 3.5 Konsep

**Heading:** Struktur data di balik buku dan anggota.

Menghubungkan kode dengan Matematika Diskrit. Tiga bagian, masing-masing dengan potongan kode asli dan padanan matematikanya.

- **Fungsi.** ID buku dipetakan ke judul dan stok lewat indeks (`judul_buku[id - 1]`, `stok_buku[id - 1]`). Setiap ID yang valid menghasilkan tepat satu judul.
- **Relasi.** `pinjaman` adalah dictionary dari ID kartu ke daftar ID buku. Pasangan (kartu, buku) yang ada di sana membentuk relasi peminjaman antara anggota dan buku.
- **Logika.** Peminjaman berhasil bila semua syarat terpenuhi secara bersamaan:

  `berhasil ⇔ angka ∧ ada ∧ stok > 0 ∧ ¬sudahDipinjam ∧ jumlahPinjaman < 3`

  Rangkaian `if / elif` di kode adalah cara program memeriksa konjungsi ini sambil menentukan pesan kegagalan yang tepat.

Tautan eksternal: manual resmi Python, https://docs.python.org/3/ (buka di tab baru dengan `rel="noopener noreferrer"`).

### Layout

Tiga baris berselang-seling: teks di satu sisi, potongan kode di sisi lain (kiri-kanan bergantian). Bukan tiga kartu sejajar. Rumus logika ditata sebagai blok tipografi tersendiri.

> Kata "himpunan" tidak dipakai kecuali kode memang memakai `set`. Versi program saat ini memakai list dan dictionary.

## 3.6 Proyek utama

**Heading:** Program yang bisa langsung dicoba.

### A. Project Showcase

Transkrip satu sesi nyata dalam bingkai terminal: masuk sebagai `Naja`, cari buku, pinjam satu buku, lihat Pinjaman saya. Transkrip dihasilkan oleh engine yang sama dengan Live Preview (atau diambil dari fixture golden test), bukan diketik tangan. Tombol **Putar ulang** di bar terminal memutar kembali baris yang sudah ada (stagger 45ms per baris) tanpa mengubah isi transkrip; selama memutar tombol berstatus `aria-disabled` dan fokus tetap dipertahankan. Pada `prefers-reduced-motion`, pemutaran ulang tidak dianimasikan.

### B. Project Description

**Judul:** Perpustakaan Kampus.

"Program berbasis Python untuk mengelola peminjaman buku perpustakaan kampus melalui terminal: pencarian judul, peminjaman maksimal 3 buku per anggota, pengembalian, pendaftaran akun, serta fitur petugas untuk menambah buku dan melihat seluruh pinjaman."

### C. Project Metadata

Daftar label–nilai (definition list), bukan badge:

- Mata kuliah: Matematika Diskrit
- Bahasa: Python
- Program studi: Teknologi Informasi

### D. Project Actions

- **Lihat ringkasan** — membuka panel ringkasan (4.3).
- **Lihat kode** — membuka Code Viewer.
- **Coba Live Preview** — membuka viewer di tab Live Preview.

## 3.7 Anggota

**Heading:** Anggota Kelompok 04.

Jumlah anggota **tidak ditulis di heading** secara manual. Angka diturunkan dari panjang `members.ts` agar tidak salah.

### Layout

Bukan grid kartu. Daftar anggota ditata seperti **buku induk** (register): tabel dengan kolom No., Nama lengkap, Peran, NIM. Baris tipis, tanpa avatar, tanpa foto AI. Pada mobile tiap baris menjadi blok bertumpuk dengan label kolom di atas nilai.

Data anggota hanya boleh berasal dari data kelompok yang diverifikasi.

## 3.8 Terima kasih & Footer

**Headline:** Terima kasih atas perhatiannya.

- Permukaan biru tua penuh lebar (`closing-bg`: #172358 terang / #121A47 gelap), bukan hitam pekat.
- Rata kiri. Tautan "Kembali ke atas" berwarna apricot (`closing-link`), berubah menjadi isian apricot saat hover; panah naik bergeser 3px.
- Footer: Kelompok 04, "Dibuat untuk tugas Project Akhir Matematika Diskrit", Copyright © 2026.

---

# 04. CORE FEATURES

## 4.1 Interactive Code Viewer

Code Viewer adalah salah satu fitur utama website.

### Presentation

Modal overlay di atas halaman utama.

Desktop:
- Centered modal, lebar sekitar 1100–1200px, tinggi sekitar 80–85vh.
- Sidebar file explorer di kiri, code workspace di kanan.

### Header

- Judul: Perpustakaan Kampus.
- Tab: **Kode** dan **Live Preview**.
- Tombol tutup.

### File Explorer

Program asli hanya satu file, jadi tampilkan hanya:

- `perpustakaan.py`

Jangan menampilkan file atau folder fiktif.

### Code Workspace

- Python syntax highlighting dengan Shiki memakai **tema kustom** yang diturunkan dari token palet (komentar `ink-muted`, string hijau, keyword biru stempel versi terang), bukan tema bawaan.
- Line numbers, monospace (JetBrains Mono), area kode dapat di-scroll.
- Tombol **Salin kode** dan indikator nama file.
- Source code berasal dari `public/source/perpustakaan.py` (file asli, tidak diketik ulang).

Bagian kode berikut diberi penanda agar bisa dirujuk dari section lain: `KARTU_ADMIN` dan `MAKS_PINJAM`, `cari_kartu`, `daftar_akun`, `tampilkan_buku`, `pinjam_buku`, `kembalikan_buku`, `tambah_buku`, `lihat_semua_pinjaman`.

### Copy Code

- Menyalin seluruh source code aktif lewat Clipboard API.
- Umpan balik "Tersalin" sesaat; pesan error jika clipboard tidak tersedia.

### Modal Behavior

- Tutup lewat tombol, Escape, atau klik backdrop.
- Scroll body dinonaktifkan saat modal terbuka.
- Fokus terkunci di dalam modal dan dikembalikan ke tombol pembuka saat ditutup.

### Responsive Behavior

- Desktop: sidebar dan editor berdampingan.
- Tablet: sidebar dipersempit.
- Mobile: modal hampir full-screen, file explorer menjadi panel yang bisa dilipat, tab Kode / Live Preview tetap terlihat, tanpa horizontal overflow pada layout modal.

## 4.2 Live Preview

Simulasi interaktif program Perpustakaan Kampus di browser.

### Purpose

Pengunjung mencoba cara kerja program tanpa menginstal Python.

### Implementation

JavaScript/TypeScript murni di browser, **bukan** menjalankan Python. Logika ditulis sebagai fungsi murni:

```ts
step(state: SessionState, input: string): { state: SessionState; output: string[] }
```

UI hanya merender `output` dan meneruskan input. Karena murni, fungsi ini mudah diuji.

### Interface

Desktop: dua panel berdampingan.

- **Terminal** (kiri): area keluaran (`role="log"`, `aria-live="polite"`), baris prompt dengan input teks, tombol Kirim, tombol **Mulai dari awal**.
- **Data** (kanan): tabel stok buku saat ini dan daftar pinjaman per kartu. Panel ini diperbarui setiap kali stok atau pinjaman berubah, sehingga relasi anggota–buku terlihat langsung.

Mobile: dua tab di dalam Live Preview, Terminal dan Data.

**Aksi cepat.** Di bawah input tersedia chip yang mengisi dan mengirim teks sesuai tahap saat ini, misalnya `KARTU001`, `Naja`, `daftar`, `1` (cari), `ADMIN001`. Chip mengirim teks yang sama dengan yang diketik, sehingga jalur kode tidak bercabang.

### Data Awal (seed)

| ID Kartu | Nama lengkap | Panggilan |
|---|---|---|
| ADMIN001 | Petugas Perpustakaan | Petugas |
| KARTU001 | Naja Syakira | Naja |
| KARTU002 | Septriana Ramadhani | Ana |
| KARTU003 | Wardatul Humairo | Humairo |
| KARTU004 | Jesika | Jesika |
| KARTU005 | M. Zihan Kholidi | Zihan |

| ID | Judul | Stok awal |
|---:|---|---:|
| 1 | Matematika Diskrit | 3 |
| 2 | Pemrograman Dasar | 2 |
| 3 | Struktur Data dan Algoritma | 2 |
| 4 | Arsitektur Komputer | 1 |
| 5 | Kalkulus Dasar | 4 |

`MAKS_PINJAM = 3`, `KARTU_ADMIN = "ADMIN001"`. Seed disimpan di satu file data (`library-seed.ts`) dan harus dicocokkan dengan `perpustakaan.py` bila program berubah.

### Alur Tahap (state machine)

| Tahap | Prompt | Input diproses oleh |
|---|---|---|
| `login` | `Masukkan nama atau ID Kartu (ketik 'daftar' jika belum punya akun, 'keluar' untuk menutup):` | login |
| `daftar-lengkap` | `Masukkan nama lengkap:` | `daftar_akun` |
| `daftar-panggilan` | `Masukkan nama panggilan:` | `daftar_akun` |
| `menu` | `Pilih menu:` | `menu` |
| `cari` | `Cari judul buku (kosongkan untuk semua):` | `cari_buku` |
| `pinjam` | `Masukkan ID buku yang ingin dipinjam:` | `pinjam_buku` |
| `kembali` | `Masukkan ID buku yang dikembalikan:` | `kembalikan_buku` |
| `tambah-judul` | `Judul buku:` | `tambah_buku` |
| `tambah-stok` | `Jumlah stok:` | `tambah_buku` |
| `selesai` | (program ditutup) | hanya Mulai dari awal |

### Katalog Pesan (verbatim dari program)

- Banner: `===== PERPUSTAKAAN KAMPUS =====`
- Login: `Akun tidak ditemukan. Ketik 'daftar' untuk membuat akun baru.`, `Selamat datang, <panggilan>`, `Program ditutup.`
- Daftar: `Akun berhasil dibuat! ID Kartu kamu: KARTU006`
- Menu: `1. Cari buku`, `2. Pinjam buku`, `3. Pinjaman saya`, `4. Kembalikan buku`, `5. Tambah buku (admin)` dan `6. Lihat semua pinjaman (admin)` (hanya admin), `0. Logout`; salah pilih: `Pilihan tidak valid.`; logout: `Sampai jumpa!`
- Cari: `Buku tidak ditemukan.` atau tabel buku.
- Pinjam: `Berhasil meminjam: <judul>` ditambah pesan gagal pada 3.4.
- Pinjaman saya: `Buku yang kamu pinjam:` lalu `- <id> <judul>`; kosong: `Kamu belum meminjam buku apa pun.`
- Kembalikan: `Buku berhasil dikembalikan. Terima kasih!` atau `Buku itu tidak ada di daftar pinjamanmu.`
- Admin: `Buku ditambahkan dengan ID <n>`, `Data tidak valid!`, `Belum ada buku yang dipinjam.`, baris `- <lengkap> (<panggilan>) meminjam <judul>`.

Semua teks ini disimpan di `messages.ts` dan dipakai oleh engine, bukan ditulis ulang di komponen.

### Tabel Buku

Fungsi `formatBookTable(ids)` meniru `tampilkan_buku`: lebar kolom judul = judul terpanjang di **baris yang ditampilkan** (minimal 5), garis `+------+` + `-` × (lebar + 2) + `+------+`, kolom ID dan Stok rata tengah selebar 4. Hasil pencarian yang lebih sedikit menghasilkan tabel yang lebih sempit, sama seperti program.

### Perilaku Program yang Harus Ditiru Apa Adanya

Berikut perilaku `perpustakaan.py` saat ini, termasuk yang mungkin tidak disengaja. Live Preview meniru semuanya. Jika kelompok memperbaiki Python, perbarui engine dan test pada saat yang sama.

1. Login memakai `masukan.upper()` untuk ID, jadi `kartu001` dan `admin001` diterima. Nama petugas tidak bisa dipakai masuk.
2. Pemeriksaan kata terlarang adalah **kecocokan penuh**, bukan potongan. `Admin Budi` lolos, `admin` tidak.
3. Pemeriksaan "sudah terdaftar" memakai `cari_kartu`, sehingga nama yang sama dengan ID kartu yang ada (mis. `kartu001`) juga ditolak.
4. Urutan pemeriksaan pinjam sesuai 3.4: stok habis diperiksa **sebelum** "sudah meminjam buku ini".
5. Petugas (`ADMIN001`) juga bisa meminjam dan mengembalikan buku.
6. `tambah_buku` menerima judul yang hanya berisi spasi (tidak di-`strip`), menerima stok `0`, dan tidak memeriksa judul ganda.
7. ID kartu baru = `KARTU` + (jumlah akun saat ini, termasuk petugas) dengan nol di depan sampai 3 digit.
8. Setelah daftar berhasil, pengguna langsung masuk ke menu tanpa login ulang.

### Reset Behavior

**Mulai dari awal** mengembalikan stok, akun, pinjaman, dan layar ke kondisi awal (kembali ke tahap `login`). Setelah `keluar`, terminal menampilkan `Program ditutup.` dan hanya tombol Mulai dari awal yang aktif.

Tidak ada data simulasi yang disimpan ke server, `localStorage`, atau `sessionStorage`; memuat ulang halaman mengembalikan simulasi ke kondisi awal. Satu-satunya kunci storage adalah preferensi tema `perpustakaan-theme`.

### Verifikasi Kesesuaian (golden test)

Kesesuaian dengan Python dijaga oleh test, bukan oleh kehati-hatian saja:

1. Siapkan beberapa skrip input (login berhasil, login gagal, daftar berhasil dan gagal, setiap pesan gagal pinjam, kembalikan, alur petugas).
2. Jalankan `perpustakaan.py` dengan input tersebut dan simpan keluarannya sebagai fixture di `src/test/fixtures/`.
3. Jalankan engine TypeScript dengan skrip input yang sama dan bandingkan keluarannya dengan fixture (setelah normalisasi akhir baris dan prompt).

Test gagal berarti Live Preview menyimpang dari program.

## 4.3 Project Summary Panel

Panel yang dibuka dari tombol **Lihat ringkasan** (modal kecil atau bagian yang bisa dibuka).

Isi:

- Tujuan program.
- Daftar fitur anggota dan petugas.
- Aturan peminjaman dan pendaftaran.
- Struktur data yang dipakai.
- Alur program dalam satu paragraf.

## 4.4 Tema Terang / Gelap

- Token warna di 2.3 diterapkan lewat CSS variables.
- Default mengikuti `prefers-color-scheme`. Pengguna bisa memilih manual dari header.
- Pilihan tema disimpan ke `localStorage` (`perpustakaan-theme`) dengan try/catch; default mengikuti `prefers-color-scheme`. Skrip inline di `index.html` menerapkan tema tersimpan sebelum render pertama untuk mencegah flash.

---

# 05. MOTION & INTERACTION DESIGN

## 5.1 Motion Philosophy

Motion yang berjalan sendiri sengaja dibuat sangat sedikit. Motion yang menjawab aksi pengguna (membuka, memilih, mengonfirmasi, menggulir) dibuat lebih kaya agar halaman terasa hidup, tetapi tetap bertujuan: menunjukkan apa yang berubah dan di mana posisi pengguna.

- Reveal scroll sekali per elemen: fade + translateY 12px, ≤400ms, hanya untuk elemen `data-reveal`.
- Hover/press kartu dan tombol memakai translate (-2px,-2px) dengan shadow keras yang membesar; active kembali ke posisi semula.
- Sticky note melayang sangat pelan (±3px, loop 6s) sebagai satu-satunya loop dekoratif.
- Tidak ada hover-lift pada kartu; umpan balik hover berupa perubahan warna, garis, atau bayangan.
- Tidak ada animasi dekoratif yang berjalan terus-menerus tanpa alasan (satu-satunya putaran adalah ikon saat tombol "Putar ulang" sedang bekerja).
- Semua motion menghormati `prefers-reduced-motion`.

## 5.2 Motion Library

CSS transition dan keyframes menjadi pilihan utama; tidak ada dependency animasi tambahan. State React hanya memicu kelas/atribut, sedangkan pengukuran posisi (pil nav, garis kemajuan baca) ditulis langsung ke CSS variable lewat `requestAnimationFrame`.

## 5.3 Animation Specification

### A. Header
- Pil nav aktif meluncur dengan `transform` dan `width`, transisi 340ms `cubic-bezier(0.22, 1, 0.36, 1)`; opacity 180ms saat muncul/hilang.
- Garis kemajuan baca diperbarui langsung mengikuti scroll.
- Tautan menu mobile masuk berurutan: 280ms, jeda 38ms per item.
- Ikon tema melakukan pop 240ms saat mode berganti; mark wordmark berputar halus 6° saat hover.

### B. Entrance dan tilt Kartu Katalog
Kartu meluncur naik 22px, membesar dari 0.985 ke 1, dan muncul dalam 560ms sekali. Pada mouse tanpa reduced motion, kartu miring maksimal ±3.5° mengikuti posisi kursor memakai `requestAnimationFrame`; kemiringan kembali ke 0 saat kursor keluar.

### C. Buka dan tutup dialog (Code Viewer / Ringkasan)
Backdrop fade-in 220ms; panel fade + scale 0.965 + translateY 10px, 300ms. Penutupan 190ms. Saat tertutup, overlay tetap ter-mount dengan `inert` dan `visibility: hidden` agar state Live Preview tidak hilang. Fokus awal masuk ke kontrol pertama, fokus terperangkap di dalam panel, `Escape`/backdrop menutup, dan fokus kembali ke pemicu.

### D. Tab dan langkah
- Tab Kode / Live Preview dan tab mobile Terminal / Data memakai indikator pil yang meluncur (260ms) di belakang label.
- Pergantian langkah desktop: slide-fade 260ms pada panel detail.
- Navigasi lompat langkah mobile: smooth scroll ke langkah, penanda aktif mengikuti posisi scroll.
- Pergantian panel tab memakai fade 190ms.

### E. Live Preview
- Baris pertukaran baru masuk dengan fade + geser 5px selama 220ms (tanpa efek mengetik).
- Angka stok yang berubah di panel Data disorot latar jingga transparan selama 650ms.
- Chip aksi cepat muncul dengan pop singkat 180ms saat tahap berganti.
- Tombol Kirim dan chip memiliki umpan balik tekan halus.
- Pesan error tampil sesuai teks program tanpa animasi tambahan; "Habis" selalu berupa teks.

### F. Showcase terminal (Proyek)
Tombol **Putar ulang** memutar ulang baris transkrip yang sudah ada dengan slide-fade 240ms dan jeda 45ms per baris; ikon berputar selama proses. Selama memutar, tombol memakai `aria-disabled` (tetap fokusabel) dan klik berikutnya diabaikan. Durasi total = 560ms + jumlah baris × 45ms.

### G. Tombol, tautan, dan permukaan
Transisi warna/border/bayangan 140–170ms. Tombol utama dan sekunder terangkat 1px saat hover dan menekan 1px/scale 0.99 saat aktif. Kartu aturan dan buku induk menyorot baris dengan latar `primary` tipis; buku induk menambah garis aksen 3px di tepi kiri. Warna tidak pernah menjadi satu-satunya penanda status.

## 5.4 Motion Timing

| Interaction | Duration |
|---|---:|
| Button and link hover | 140–180ms |
| Header nav pill | 340ms |
| Mobile menu link stagger | 280ms + 38ms/item |
| Hero card entrance | 560ms |
| Hero pointer tilt | 200ms ease + rAF |
| Modal open | 220ms backdrop / 300ms panel |
| Modal close | 190ms |
| Tab thumb slide | 260ms |
| Step change | 260ms |
| Panel fade | 190ms |
| Terminal exchange entry | 220ms |
| Stock highlight | 650ms |
| Replay total | 560ms + n × 45ms |

## 5.5 Performance & Accessibility

- Utamakan `transform` dan `opacity`; posisi dinamis ditulis ke CSS variable, bukan state React per frame.
- `prefers-reduced-motion`: entrance, stagger, slide, pop, replay, dan putaran dihapus; tombol Putar ulang langsung kembali ke baris pertama tanpa state "Memutar…"; dialog dan tab muncul tanpa transisi; sorotan stok menjadi perubahan statis; tilt dimatikan; smooth scroll menjadi langsung; transisi transform tombol dinonaktifkan.
- Semua target sentuh minimal 44×44px; fokus terlihat 2px; status tetap dapat dibaca tanpa warna.
- Animasi tidak boleh menghalangi interaksi atau menyebabkan layout shift.

---

# 06. RESPONSIVE DESIGN SPECIFICATION

Pendekatan mobile-first.

## 6.1 Breakpoints

| Device | Width |
|---|---|
| Small Mobile | 320–374px |
| Mobile | 375–639px |
| Tablet | 640–1023px |
| Desktop | 1024–1439px |
| Large Desktop | ≥1440px |

## 6.2 Responsive Rules

**Header**
- Desktop: navigasi horizontal.
- Mobile: wordmark + tombol menu; menu sebagai panel dari atas.

**Hero**
- Desktop: teks kiri, Kartu Katalog kanan dengan bleed.
- Mobile: bertumpuk; kartu penuh lebar, font tabel mengikuti lebar viewport.

**Cara kerja**
- Desktop: daftar langkah sticky + cuplikan terminal.
- Mobile: langkah dan cuplikan bertumpuk.

**Aturan**
- Desktop: teks pengantar di samping tabel.
- Mobile: pengantar di atas, tabel di bawah dalam kontainer yang bisa di-scroll horizontal.

**Konsep**
- Desktop: baris berselang-seling teks/kode.
- Mobile: teks lalu kode, semua satu kolom.

**Proyek**
- Desktop: transkrip sesi besar + deskripsi dan metadata.
- Mobile: transkrip dipersingkat, deskripsi di bawahnya.

**Code Viewer / Live Preview**
- Desktop: sidebar + workspace; terminal dan panel Data berdampingan.
- Mobile: panel file bisa dilipat; Terminal dan Data menjadi dua tab.

**Anggota**
- Desktop dan tablet: tabel register.
- Mobile: baris menjadi blok bertumpuk.

## 6.3 Responsive Requirements

- Tidak ada horizontal scroll yang tidak disengaja pada halaman.
- Tidak ada teks terpotong atau elemen interaktif yang saling menimpa.
- Target sentuh minimal 44 × 44px.
- Modal muat dalam tinggi viewport, termasuk saat keyboard layar terbuka (input terminal harus tetap terlihat).
- Tabel keluaran terminal (45 karakter) terbaca di lebar 360px tanpa scroll horizontal.
- Konten menyusun ulang (reflow), bukan sekadar mengecil.

---

# 07. TECHNOLOGY STACK

## 7.1 Core Stack

| Technology | Purpose |
|---|---|
| React | UI component architecture |
| TypeScript | Type safety |
| Vite | Development and build tool |
| Tailwind CSS v4 | Styling (token lewat CSS variables) |
| Motion | Animasi yang tidak bisa ditangani CSS (opsional) |
| Lucide React | Ikon fungsional |
| Shiki | Python syntax highlighting |

## 7.2 Supporting Tools

| Tool | Purpose |
|---|---|
| Git / GitHub | Version control dan repository |
| npm | Package management |
| ESLint | Code quality |
| Vitest | Menguji engine dan golden test |
| Python 3 | Membuat fixture golden test dari `perpustakaan.py` |
| Cloudflare Pages | Static hosting |

## 7.3 Typography Packages

- `@fontsource-variable/archivo` (varian `wdth.css`: weight 100–900, stretch 62–125%)
- `@fontsource-variable/jetbrains-mono`

Gunakan paket font lokal agar tidak bergantung pada request font eksternal.

## 7.4 Dependencies

Core: `react`, `react-dom`, `lucide-react`, `shiki`, dan `motion` (hanya bila dipakai).

Dev: `vite`, `typescript`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `eslint`, `vitest`, `@types/react`, `@types/react-dom`.

Tidak memakai UI component library. Komponen dibuat khusus mengikuti design system.

## 7.5 Technology Decisions

Tidak menggunakan: Next.js, React Router, Express, Flask, Prisma, PostgreSQL, SQLite, Supabase, Firebase, authentication framework.

Alasan: seluruh kebutuhan dapat diselesaikan sebagai static frontend application.

---

# 08. APPLICATION ARCHITECTURE

## 8.1 Architecture Type

Static Single-Page React Application.

Browser → React Application → Static Project Data → UI Components.

- Code Viewer membaca source code dari static asset `public/source/perpustakaan.py`.
- Live Preview menjalankan `library-engine.ts` secara lokal di browser.
- Tidak ada request ke backend API.

## 8.2 Data Management

Data statis dalam file TypeScript:

- `project.ts` (judul, deskripsi, metadata)
- `members.ts` (anggota kelompok)
- `library-seed.ts` (akun, buku, stok awal, `MAKS_PINJAM`, `KARTU_ADMIN`)
- `messages.ts` (seluruh teks keluaran program)
- `navigation.ts`

Jangan menulis data anggota atau teks program berulang di banyak komponen.

## 8.3 Engine

`lib/library-engine.ts` berisi logika program sebagai fungsi murni:

- `createSession()` membuat state awal dari seed.
- `step(state, input)` memproses satu baris input dan mengembalikan state baru beserta baris keluaran.
- `formatBookTable(ids, books)` menghasilkan tabel teks.
- `findCard(input, accounts)` meniru `cari_kartu`.

Engine tidak mengimpor React dan tidak menyentuh DOM.

## 8.4 State Management

`useState` dan `useReducer` sesuai kebutuhan. Tidak memerlukan Redux atau Zustand.

State UI lokal: menu mobile, tema, viewer terbuka/tutup, tab aktif, tab Terminal/Data, state sesi engine.

## 8.5 Storage

Tidak menggunakan storage untuk data simulasi; seluruh state demo kembali ke kondisi awal saat halaman dimuat ulang. Preferensi tema saja yang disimpan ke `localStorage` dengan try/catch.

---

# 09. PROJECT FOLDER STRUCTURE

```text
perpustakaan-web/
│
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   └── source/
│       └── perpustakaan.py
│
├── src/
│   ├── app/
│   │   └── App.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx
│   │   │   ├── SiteFooter.tsx
│   │   │   ├── PageContainer.tsx
│   │   │   └── ThemeToggle.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── BookTable.tsx
│   │       └── RuleTable.tsx
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── FlowSection.tsx
│   │   ├── RulesSection.tsx
│   │   ├── ConceptSection.tsx
│   │   ├── ProjectSection.tsx
│   │   ├── MembersSection.tsx
│   │   └── ThankYouSection.tsx
│   │
│   ├── features/
│   │   ├── catalog-card/
│   │   │   └── CatalogCard.tsx
│   │   ├── code-viewer/
│   │   │   ├── CodeViewerDialog.tsx
│   │   │   ├── FileExplorer.tsx
│   │   │   ├── CodeEditor.tsx
│   │   │   └── CodeViewerHeader.tsx
│   │   └── live-preview/
│   │       ├── LivePreview.tsx
│   │       ├── TerminalPane.tsx
│   │       ├── DataPanel.tsx
│   │       └── QuickActions.tsx
│   │
│   ├── data/
│   │   ├── project.ts
│   │   ├── members.ts
│   │   ├── library-seed.ts
│   │   ├── messages.ts
│   │   └── navigation.ts
│   │
│   ├── hooks/
│   │   └── useActiveSection.ts
│   │
│   ├── lib/
│   │   ├── library-engine.ts
│   │   ├── clipboard.ts
│   │   └── python-highlighter.ts
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── tokens.css
│   │   └── animations.css
│   │
│   ├── test/
│   │   ├── library-engine.test.ts
│   │   ├── golden.test.ts
│   │   └── fixtures/
│   │
│   └── main.tsx
│
├── scripts/
│   └── make-fixtures.py
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
├── .gitignore
└── README.md
```

## Folder Responsibilities

- **components/** — komponen visual reusable.
- **sections/** — komponen utama setiap section halaman.
- **features/** — fitur dengan logic dan UI khusus: Kartu Katalog, Code Viewer, Live Preview.
- **data/** — informasi proyek, anggota, seed, dan teks program.
- **lib/** — logika murni tanpa rendering, termasuk engine.
- **styles/** — design tokens, global styling, animasi.
- **public/source/** — source code Python asli untuk Code Viewer.
- **scripts/** — skrip pembuat fixture golden test dari program Python.

---

# 10. ACCESSIBILITY & QUALITY

## 10.1 Accessibility

- Semantic HTML dan hierarki heading yang logis.
- Navigasi keyboard penuh; fokus terlihat jelas (warna `link`, minimal 2px).
- Modal berlabel, fokus terkunci, fokus kembali ke pemicu.
- Terminal: area keluaran `role="log"` dengan `aria-live="polite"`; input punya label yang terhubung ke prompt aktif.
- Tabel memakai markup `<table>` dengan `<th>` yang benar. Tabel teks pada kartu dan terminal memiliki padanan teks untuk pembaca layar.
- Kontras teks memenuhi WCAG AA di kedua tema.
- Status tidak hanya dibedakan warna (mis. "Habis" tertulis).
- Reduced motion dihormati.
- Tombol punya label yang jelas.

## 10.2 SEO & Metadata

- Page title, meta description, favicon, Open Graph title/description/image.
- Bahasa: `id`.

Title: Perpustakaan Kampus — Sistem Peminjaman Buku | Kelompok 04

Description: Presentasi proyek Perpustakaan Kampus, program Python untuk mencari, meminjam, dan mengembalikan buku, oleh Kelompok 04.

## 10.3 Performance

- Hindari dependency yang tidak dibutuhkan.
- Muat Shiki hanya saat Code Viewer pertama kali dibuka.
- Hindari gradient, blur, dan bayangan berat; gunakan SVG/CSS untuk Kartu Katalog.
- Font lokal; hindari layout shift.
- Build berhasil tanpa error dan tanpa console error yang tidak ditangani.

## 10.4 Browser Compatibility

Chrome, Edge, Firefox, Safari, Mobile Chrome, Mobile Safari.

---

# 11. DEPLOYMENT & VERSION CONTROL

## 11.1 Hosting

Cloudflare Pages.

## 11.2 Repository

GitHub: `perpustakaan-web`.

- `main`: production-ready.
- Feature branches: perubahan tertentu.

## 11.3 Build Configuration

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | npm run build |
| Output directory | dist |
| Production branch | main |

## 11.4 Deployment Flow

1. Development lokal.
2. Commit dengan Git.
3. Push ke GitHub.
4. Cloudflare Pages mengambil repository.
5. Vite menjalankan production build.
6. Folder `dist` dipublikasikan di domain pages.dev.

Fixture golden test dibuat secara lokal (`scripts/make-fixtures.py`) dan di-commit, sehingga build di Cloudflare tidak membutuhkan Python.

---

# 12. DEVELOPMENT ROADMAP

## Phase 01 — Foundation & Tokens
- Project Vite + React + TypeScript, Tailwind CSS.
- Folder structure.
- `tokens.css` terang dan gelap, font Archivo (wdth/wght) dan JetBrains Mono.
- Salin `perpustakaan.py` ke `public/source/`.

**Deliverable:** fondasi siap, token tema berfungsi.

## Phase 02 — Engine & Parity
- `library-seed.ts`, `messages.ts`.
- `library-engine.ts` (`createSession`, `step`, `formatBookTable`, `findCard`).
- `make-fixtures.py` dan golden test.

**Deliverable:** engine lulus golden test terhadap program Python.

## Phase 03 — Sections
- Header, Hero + Kartu Katalog, Cara kerja, Aturan, Konsep, Proyek, Anggota, Terima kasih, Footer.

**Deliverable:** seluruh section selesai dan responsif di kedua tema.

## Phase 04 — Interactive Features
- Code Viewer, file explorer, highlighting, Salin kode.
- Live Preview (terminal, panel Data, aksi cepat, Mulai dari awal).
- Project Summary.

**Deliverable:** fitur utama berfungsi.

## Phase 05 — Refinement, Testing & Deployment
- Motion interaksi (bukan animasi dekoratif berulang), reduced motion.
- Uji fungsi, responsif, aksesibilitas, performa.
- Production build, GitHub, Cloudflare Pages.

**Deliverable:** website siap dipresentasikan dan dapat diakses publik.

---

# 13. ACCEPTANCE CRITERIA

Website v3.0 selesai apabila:

### Visual & Layout
- [ ] Identitas visual konsisten di tema terang dan gelap.
- [ ] Kartu Katalog menjadi satu-satunya fokus hero.
- [ ] Tidak ada elemen pada daftar larangan 2.2.
- [ ] Setiap section punya bentuk layout yang sesuai isinya.
- [ ] Typography hierarchy jelas, tidak ada teks di bawah 12px.

### Kesesuaian dengan Program
- [ ] Tabel pada kartu, showcase, dan Live Preview identik dengan keluaran Python.
- [ ] Semua golden test lulus.
- [ ] Tidak ada fitur atau data yang tidak ada di `perpustakaan.py`.

### Responsive
- [ ] Berfungsi di mobile, tablet, dan desktop.
- [ ] Tidak ada horizontal overflow yang tidak disengaja.
- [ ] Tabel 45 karakter terbaca di 360px.
- [ ] Code Viewer dan Live Preview nyaman dipakai di mobile.

### Functional
- [ ] Navigasi dan indikator section aktif bekerja.
- [ ] Code Viewer dapat dibuka dan ditutup; fokus kembali ke pemicu.
- [ ] Salin kode berfungsi dan memberi umpan balik.
- [ ] Live Preview: login, daftar, cari, pinjam, pinjaman saya, kembalikan, alur petugas.
- [ ] Panel Data mengikuti stok dan pinjaman.
- [ ] Mulai dari awal mengembalikan kondisi seed.
- [ ] Ganti tema berfungsi.
- [ ] Tautan eksternal berfungsi.

### Motion
- [ ] Entrance hero berjalan satu kali; tilt kartu hanya pada mouse.
- [ ] Pil nav, garis kemajuan baca, menu mobile stagger, dan thumb tab berjalan.
- [ ] Langkah Cara kerja, sorotan stok, entri terminal, chip, dan Putar ulang berjalan.
- [ ] Reduced motion dihormati di semua animasi dan smooth scroll.

### Engineering
- [ ] TypeScript tanpa type error, ESLint tanpa error.
- [ ] Production build berhasil, tanpa runtime error.
- [ ] Data statis tidak diduplikasi berlebihan.

### Deployment
- [ ] Repository di GitHub.
- [ ] Cloudflare Pages berhasil deploy dan dapat diakses publik.

---

# 14. TECHNICAL CONSTRAINTS & IMPORTANT DECISIONS

1. Website tetap static frontend selama kebutuhan v2.0 belum berubah.
2. Tidak menambahkan backend atau database tanpa alasan fungsional yang jelas.
3. Source code Python yang ditampilkan adalah source code asli proyek.
4. Live Preview memakai JavaScript/TypeScript, bukan menjalankan Python.
5. Perilaku Live Preview wajib identik dengan Python dan dijaga oleh golden test.
6. Jangan membuat data anggota, buku, keluaran, atau fitur fiktif (termasuk tenggat, denda, sampul).
7. Setiap tombol dan kontrol interaktif harus punya fungsi nyata.
8. Semua section dirancang responsive.
9. Motion memperhatikan accessibility dan performa.
10. Jangan menambah dependency hanya karena populer.
11. Pertahankan design system ini saat mengembangkan komponen baru.
12. Jika requirement berubah, dokumentasikan perubahan sebelum implementasi.
13. Jika `perpustakaan.py` diubah, perbarui `library-seed.ts`, `messages.ts`, engine, fixture, dan test dalam perubahan yang sama.

---

# 15. DEFINITION OF DONE

Perpustakaan Kampus Website v5.0 dianggap siap apabila website telah:

- Menyampaikan tujuan proyek dan cara kerja program dengan jelas.
- Menjelaskan aturan peminjaman dan pendaftaran sesuai program.
- Menghubungkan implementasi dengan konsep Matematika Diskrit secara akurat.
- Memungkinkan pengunjung membaca source code Python asli.
- Menyediakan Live Preview yang terbukti sesuai program lewat test.
- Memperkenalkan seluruh anggota kelompok dengan data yang terverifikasi.
- Memiliki identitas visual khas (Kartu Katalog) tanpa pola desain generik.
- Responsif dan nyaman di tema terang dan gelap.
- Dapat diakses publik melalui deployment.

---

**END OF BLUEPRINT 3.0**

Perpustakaan Kampus — Kelompok 01

Group 01 · Project Presentation · 2026