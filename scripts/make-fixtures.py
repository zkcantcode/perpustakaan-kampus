"""Membuat fixture golden test dari program Python asli.

Jalankan dari root proyek:
    python scripts/make-fixtures.py

Setiap skrip input dijalankan terhadap perpustakaan.py. Prompt input() dibuang,
lalu sisa stdout (keluaran print) disimpan baris per baris ke
src/test/fixtures/<nama>.json. File fixture di-commit, sehingga build di CI
tidak membutuhkan Python.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROGRAM = ROOT / "perpustakaan.py"
FIXTURES = ROOT / "src" / "test" / "fixtures"

# Prompt persis seperti di perpustakaan.py (input() mencetaknya tanpa newline).
PROMPTS = [
    "Masukkan nama atau ID Kartu (ketik 'daftar' jika belum punya akun, 'keluar' untuk menutup): ",
    "Masukkan nama lengkap: ",
    "Masukkan nama panggilan: ",
    "Pilih menu: ",
    "Cari judul buku (kosongkan untuk semua): ",
    "Masukkan ID buku yang ingin dipinjam: ",
    "Masukkan ID buku yang dikembalikan: ",
    "Judul buku: ",
    "Jumlah stok: ",
]

SCENARIOS: list[dict[str, object]] = [
    {
        "name": "login-sukses",
        "description": "Login dengan nama panggilan, logout, lalu keluar.",
        "inputs": ["Naja", "0", "keluar"],
    },
    {
        "name": "login-gagal",
        "description": "Akun tidak ditemukan, lalu keluar.",
        "inputs": ["Tidak Ada", "keluar"],
    },
    {
        "name": "login-id-kartu-huruf-kecil",
        "description": "ID kartu tidak peka huruf besar/kecil.",
        "inputs": ["kartu001", "0", "keluar"],
    },
    {
        "name": "admin-lewat-nama-ditolak",
        "description": "Petugas gagal masuk lewat nama, berhasil lewat ID kartu.",
        "inputs": ["Petugas", "ADMIN001", "0", "keluar"],
    },
    {
        "name": "login-keluar-tidak-peka-huruf",
        "description": "Kata keluar tidak peka huruf besar/kecil.",
        "inputs": ["Keluar"],
    },
    {
        "name": "daftar-sukses",
        "description": "Daftar akun baru, langsung masuk menu, lalu login lagi dengan nama panggilan.",
        "inputs": ["daftar", "Budi Santoso", "Budi", "0", "Budi", "0", "keluar"],
    },
    {
        "name": "daftar-nama-kosong",
        "description": "Nama lengkap atau panggilan kosong ditolak.",
        "inputs": ["daftar", "", "Budi", "daftar", "Sari", "", "keluar"],
    },
    {
        "name": "daftar-kata-terlarang",
        "description": "Kata terlarang dicocokkan penuh; 'Admin Budi' tetap boleh.",
        "inputs": ["daftar", "admin", "Budi", "daftar", "Admin Budi", "Budi", "0", "keluar"],
    },
    {
        "name": "daftar-duplikat",
        "description": "Nama yang sudah ada atau sama dengan ID kartu ditolak.",
        "inputs": ["daftar", "Naja Syakira", "Budi", "daftar", "Budi", "kartu001", "daftar", "Budi", "naja", "keluar"],
    },
    {
        "name": "cari-buku",
        "description": "Pencarian sebagian judul, tidak peka huruf, kosong menampilkan semua.",
        "inputs": ["Naja", "1", "data", "1", "DASAR", "1", "tidak ada", "1", "", "0", "keluar"],
    },
    {
        "name": "pinjam-alur-lengkap",
        "description": "Semua tahap pinjam, pinjaman saya, dan kembalikan.",
        "inputs": [
            "Naja", "2", "abc", "2", "99", "2", "1", "2", "1", "3",
            "4", "3", "4", "1", "3", "4", "0", "keluar",
        ],
    },
    {
        "name": "pinjam-urutan-stok-dan-duplikat",
        "description": "Stok habis diperiksa sebelum 'sedang meminjam buku ini'.",
        "inputs": ["Naja", "2", "4", "2", "4", "0", "keluar"],
    },
    {
        "name": "pinjam-maksimal-tiga",
        "description": "Anggota maksimal meminjam tiga buku.",
        "inputs": ["Naja", "2", "1", "2", "2", "2", "3", "2", "5", "3", "0", "keluar"],
    },
    {
        "name": "stok-habis-anggota-lain",
        "description": "Buku dengan stok terakhir habis untuk anggota berikutnya.",
        "inputs": ["Naja", "2", "4", "0", "Ana", "2", "4", "0", "keluar"],
    },
    {
        "name": "ambil-buku-tidak-valid",
        "description": "ID bukan angka, nol, di luar jangkauan, negatif, dan desimal.",
        "inputs": ["Naja", "2", "0", "2", "6", "2", "-1", "2", "1.5", "0", "keluar"],
    },
    {
        "name": "kembali-tanpa-pinjam-dan-anggota-bukan-admin",
        "description": "Kembalikan saat tidak meminjam; menu admin tidak tersedia untuk anggota.",
        "inputs": ["Naja", "4", "5", "6", "0", "keluar"],
    },
    {
        "name": "admin-fitur",
        "description": "Admin menambah buku (termasuk kasus tidak valid), melihat hasil, meminjam, melihat semua pinjaman, dan mengembalikan.",
        "inputs": [
            "ADMIN001",
            "5", "Fisika Kuantum", "2",
            "5", "", "2",
            "5", "Buku X", "abc",
            "5", "   ", "0",
            "1", "",
            "2", "6",
            "6",
            "3",
            "4", "6",
            "6",
            "0", "keluar",
        ],
    },
]


def strip_prompts(raw: str) -> str:
    result = raw
    for prompt in PROMPTS:
        result = result.replace(prompt, "")
    return result


def run_scenario(inputs: list[str]) -> str:
    stdin_text = "\n".join(inputs) + "\n"
    env = dict(os.environ)
    env["PYTHONIOENCODING"] = "utf-8"
    process = subprocess.run(
        [sys.executable, str(PROGRAM)],
        input=stdin_text,
        capture_output=True,
        text=True,
        encoding="utf-8",
        env=env,
        cwd=str(ROOT),
        check=False,
    )
    if process.returncode != 0:
        raise RuntimeError(
            f"Program keluar dengan kode {process.returncode}:\n{process.stderr}"
        )
    stripped = strip_prompts(process.stdout.replace("\r\n", "\n"))
    if stripped.endswith("\n"):
        stripped = stripped[:-1]
    if stripped == "":
        return []
    return stripped.split("\n")


def main() -> None:
    if not PROGRAM.exists():
        raise SystemExit(f"Tidak menemukan {PROGRAM}")
    FIXTURES.mkdir(parents=True, exist_ok=True)
    for old in FIXTURES.glob("*.json"):
        old.unlink()

    for scenario in SCENARIOS:
        name = str(scenario["name"])
        inputs = [str(item) for item in scenario["inputs"]]  # type: ignore[union-attr]
        lines = run_scenario(inputs)
        payload = {
            "name": name,
            "description": scenario["description"],
            "inputs": inputs,
            "lines": lines,
        }
        path = FIXTURES / f"{name}.json"
        path.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        print(f"{name}: {len(lines)} baris")

    print(f"Selesai. {len(SCENARIOS)} fixture ditulis ke {FIXTURES.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
