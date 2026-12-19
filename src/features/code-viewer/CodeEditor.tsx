import type { HighlightedLine } from "../../lib/python-highlighter";

interface CodeEditorProps {
  lines: HighlightedLine[] | null;
  loading: boolean;
  error: boolean;
  onRetry?: () => void;
}

/**
 * Penanda bagian kode yang bisa dirujuk dari section lain (blueprint 4.1).
 * Diberi id `kode-<simbol>` dan label kecil di ujung baris definisi.
 */
const CODE_MARKERS = [
  "KARTU_ADMIN",
  "MAKS_PINJAM",
  "cari_kartu",
  "daftar_akun",
  "tampilkan_buku",
  "pinjam_buku",
  "kembalikan_buku",
  "tambah_buku",
  "lihat_semua_pinjaman",
] as const;

function markerForLine(raw: string): string | undefined {
  for (const symbol of CODE_MARKERS) {
    if (raw.startsWith(`${symbol} =`) || raw.startsWith(`def ${symbol}(`)) {
      return symbol;
    }
  }
  return undefined;
}

export function CodeEditor({ lines, loading, error, onRetry }: CodeEditorProps) {
  return (
    <div
      className="code-scroll"
      role="region"
      aria-label="Source code perpustakaan.py"
      tabIndex={0}
    >
      {loading ? (
        <p className="code-state">Memuat source code…</p>
      ) : error ? (
        <div className="code-state" role="alert">
          <p>Source code tidak bisa dimuat. Periksa koneksi lalu coba muat ulang.</p>
          {onRetry ? (
            <button type="button" className="code-state__retry" onClick={onRetry}>
              Coba lagi
            </button>
          ) : null}
        </div>
      ) : lines ? (
        <div className="code-body">
          {lines.map((line, index) => {
            const raw = line.map((token) => token.content).join("");
            const marker = markerForLine(raw);
            return (
              <div
                key={index}
                id={marker ? `kode-${marker}` : undefined}
                data-symbol={marker}
                className={`code-line${marker ? " code-line--marked" : ""}`}
              >
                <span className="code-line__no" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="code-line__content">
                  {line.length === 0
                    ? " "
                    : line.map((token, tokenIndex) => (
                        <span
                          key={tokenIndex}
                          style={token.color ? { color: token.color } : undefined}
                        >
                          {token.content}
                        </span>
                      ))}
                </span>
                {marker ? <span className="code-line__marker">{marker}</span> : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
