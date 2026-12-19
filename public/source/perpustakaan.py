# ----- DATA -----

# Kartu admin
KARTU_ADMIN = "ADMIN001"

# Batas buku yang boleh dipinjam sekaligus
MAKS_PINJAM = 3

# Data anggota
nama_lengkap = {
    "ADMIN001": "Petugas Perpustakaan",
    "KARTU001": "Naja Syakira",
    "KARTU002": "Septriana Ramadhani",
    "KARTU003": "Wardatul Humairo",
    "KARTU004": "Jesika",
    "KARTU005": "M. Zihan Kholidi",
}
nama_panggilan = {
    "ADMIN001": "Petugas",
    "KARTU001": "Naja",
    "KARTU002": "Ana",
    "KARTU003": "Humairo",
    "KARTU004": "Jesika",
    "KARTU005": "Zihan",
}

# Data buku
judul_buku = [
    "Matematika Diskrit",
    "Pemrograman Dasar",
    "Struktur Data dan Algoritma",
    "Arsitektur Komputer",
    "Kalkulus Dasar",
]
stok_buku = [3, 2, 2, 1, 4]

# Data pinjaman
pinjaman = {}
for kartu in nama_lengkap:
    pinjaman[kartu] = []


# ----- FUNGSI AKUN -----
def cari_kartu(masukan):
    # Mencari ID kartu dari ID kartu, nama lengkap, ATAU nama panggilan.
    hasil = ""
    if masukan.upper() in nama_lengkap:
        hasil = masukan.upper()
    else:
        for kartu in nama_lengkap:
            # admin hanya bisa masuk lewat scan kartu, bukan lewat nama
            if kartu != KARTU_ADMIN:
                cocok_lengkap = nama_lengkap[kartu].lower() == masukan.lower()
                cocok_panggilan = nama_panggilan[kartu].lower() == masukan.lower()
                if cocok_lengkap or cocok_panggilan:
                    hasil = kartu
    return hasil


def daftar_akun():
    # Membuat akun baru
    kata_terlarang = ["daftar", "keluar", "admin", "petugas", "perpustakaan"]
    lengkap = input("Masukkan nama lengkap: ").strip()
    panggil = input("Masukkan nama panggilan: ").strip()
    id_kartu = ""

    if lengkap == "" or panggil == "":
        print("Nama lengkap dan nama panggilan tidak boleh kosong!")
    elif lengkap.lower() in kata_terlarang or panggil.lower() in kata_terlarang:
        print("Nama itu tidak boleh dipakai.")
    elif cari_kartu(lengkap) != "" or cari_kartu(panggil) != "":
        print("Nama lengkap atau nama panggilan sudah terdaftar.")
    else:
        # Tambahkan angka 0 di depan sampai 3 digit (6 -> 006)
        id_kartu = "KARTU" + str(len(nama_lengkap)).zfill(3)
        nama_lengkap[id_kartu] = lengkap
        nama_panggilan[id_kartu] = panggil
        pinjaman[id_kartu] = []
        print("Akun berhasil dibuat! ID Kartu kamu:", id_kartu)
    return id_kartu


# ----- FUNGSI TAMPILAN -----
def tampilkan_buku(daftar_id):
    # list ID buku yang mau ditampilkan
    if len(daftar_id) == 0:
        print("Buku tidak ditemukan.")
    else:
        # lebar kolom judul mengikuti judul yang paling panjang
        lebar = 5
        for id_buku in daftar_id:
            judul = judul_buku[id_buku - 1]
            if len(judul) > lebar:
                lebar = len(judul)

        garis = "+------+" + "-" * (lebar + 2) + "+------+"
        print(garis)
        print("|  ID  | " + "Judul".ljust(lebar) + " | Stok |")
        print(garis)
        for id_buku in daftar_id:
            judul = judul_buku[id_buku - 1]
            stok = stok_buku[id_buku - 1]
            print("| " + str(id_buku).center(4) + " | " + judul.ljust(lebar) + " | " + str(stok).center(4) + " |")
        print(garis)


# ----- FITUR ANGGOTA -----
def cari_buku():
    kata = input("Cari judul buku (kosongkan untuk semua): ").lower()
    hasil = []
    for i in range(len(judul_buku)):
        if kata in judul_buku[i].lower():
            hasil.append(i + 1)  # simpan ID buku (urutan + 1)
    tampilkan_buku(hasil)


def pinjam_buku(kartu):
    teks = input("Masukkan ID buku yang ingin dipinjam: ")
    if not teks.isdigit():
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
            print("Berhasil meminjam:", judul_buku[id_buku - 1])


def pinjaman_saya(kartu):
    if len(pinjaman[kartu]) == 0:
        print("Kamu belum meminjam buku apa pun.")
    else:
        print("Buku yang kamu pinjam:")
        for id_buku in pinjaman[kartu]:
            print("-", id_buku, judul_buku[id_buku - 1])


def kembalikan_buku(kartu):
    if len(pinjaman[kartu]) == 0:
        print("Kamu belum meminjam buku apa pun.")
    else:
        pinjaman_saya(kartu)
        teks = input("Masukkan ID buku yang dikembalikan: ")
        if teks.isdigit() and int(teks) in pinjaman[kartu]:
            id_buku = int(teks)
            pinjaman[kartu].remove(id_buku)
            stok_buku[id_buku - 1] = stok_buku[id_buku - 1] + 1
            print("Buku berhasil dikembalikan. Terima kasih!")
        else:
            print("Buku itu tidak ada di daftar pinjamanmu.")


# ----- FITUR ADMIN -----
def tambah_buku():
    judul = input("Judul buku: ")
    stok = input("Jumlah stok: ")
    if judul == "" or not stok.isdigit():
        print("Data tidak valid!")
    else:
        judul_buku.append(judul)
        stok_buku.append(int(stok))
        print("Buku ditambahkan dengan ID", len(judul_buku))


def lihat_semua_pinjaman():
    ada = False
    for kartu in pinjaman:
        for id_buku in pinjaman[kartu]:
            print("-", nama_lengkap[kartu], "(" + nama_panggilan[kartu] + ") meminjam", judul_buku[id_buku - 1])
            ada = True
    if not ada:
        print("Belum ada buku yang dipinjam.")


# ----- MENU -----
def menu(kartu):
    selesai = False
    while not selesai:
        print("\n--- MENU ---")
        print("1. Cari buku")
        print("2. Pinjam buku")
        print("3. Pinjaman saya")
        print("4. Kembalikan buku")
        if kartu == KARTU_ADMIN:
            print("5. Tambah buku (admin)")
            print("6. Lihat semua pinjaman (admin)")
        print("0. Logout")

        pilihan = input("Pilih menu: ")
        if pilihan == "1":
            cari_buku()
        elif pilihan == "2":
            pinjam_buku(kartu)
        elif pilihan == "3":
            pinjaman_saya(kartu)
        elif pilihan == "4":
            kembalikan_buku(kartu)
        elif pilihan == "5" and kartu == KARTU_ADMIN:
            tambah_buku()
        elif pilihan == "6" and kartu == KARTU_ADMIN:
            lihat_semua_pinjaman()
        elif pilihan == "0":
            print("Sampai jumpa!")
            selesai = True
        else:
            print("Pilihan tidak valid.")


# ----- PROGRAM UTAMA -----
lanjut = True
while lanjut:
    print("\n===== PERPUSTAKAAN KAMPUS =====")
    masukan = input("Masukkan nama atau ID Kartu (ketik 'daftar' jika belum punya akun, 'keluar' untuk menutup): ").strip()

    kartu = ""
    if masukan.lower() == "keluar":
        print("Program ditutup.")
        lanjut = False
    elif masukan.lower() == "daftar":
        kartu = daftar_akun()
    else:
        kartu = cari_kartu(masukan)
        if kartu == "":
            print("Akun tidak ditemukan. Ketik 'daftar' untuk membuat akun baru.")

    # kalau login/daftar berhasil, masuk ke menu
    if kartu != "":
        print("Selamat datang,", nama_panggilan[kartu])
        menu(kartu)