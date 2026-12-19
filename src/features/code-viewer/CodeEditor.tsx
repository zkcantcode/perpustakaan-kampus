import type { CSSProperties } from "react";
import type { HighlightedLine } from "../../lib/python-highlighter";
import { CODE_MARKERS } from "./code-markers";

interface CodeEditorProps {
  lines: HighlightedLine[] | null;
  loading: boolean;
  error: boolean;
  onRetry?: () => void;
  flashedSymbol?: string | null;
}

/** Pola baris realistis untuk skeleton editor Python (indentasi & lebar bervariasi). */
const SKELETON_ROWS: readonly { indent: number; width: string }[] = [
  { indent: 0, width: "26%" },
  { indent: 0, width: "38%" },
  { indent: 0, width: "0%" },
  { indent: 0, width: "44%" },
  { indent: 1, width: "52%" },
  { indent: 1, width: "48%" },
  { indent: 1, width: "56%" },
  { indent: 0, width: "12%" },
  { indent: 0, width: "0%" },
  { indent: 0, width: "34%" },
  { indent: 1, width: "62%" },
  { indent: 1, width: "46%" },
  { indent: 2, width: "58%" },
  { indent: 2, width: "42%" },
  { indent: 1, width: "36%" },
  { indent: 0, width: "0%" },
  { indent: 0, width: "40%" },
  { indent: 1, width: "50%" },
];

function markerForLine(raw: string): string | undefined {
  for (const symbol of CODE_MARKERS) {
    if (raw.startsWith(`${symbol} =`) || raw.startsWith(`def ${symbol}(`)) {
      return symbol;
    }
  }
  return undefined;
}

export function CodeEditor({
  lines,
  loading,
  error,
  onRetry,
  flashedSymbol,
}: CodeEditorProps) {
  return (
    <div
      className="code-scroll"
      role="region"
      aria-label="Source code perpustakaan.py"
      tabIndex={0}
    >
      {loading ? (
        <div className="code-skeleton" role="status" aria-live="polite">
          <span className="sr-only">Memuat source code perpustakaan.py…</span>
          {SKELETON_ROWS.map((row, index) => (
            <div key={index} className="code-line code-skeleton__row" aria-hidden="true">
              <span className="code-line__no">{index + 1}</span>
              <span className="code-skeleton__track">
                {row.width !== "0%" ? (
                  <span
                    className="code-skeleton__bar"
                    style={
                      {
                        width: row.width,
                        marginLeft: `${row.indent * 1.5}rem`,
                        "--sk-i": index,
                      } as CSSProperties
                    }
                  />
                ) : null}
              </span>
            </div>
          ))}
        </div>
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
                className={`code-line${marker ? " code-line--marked" : ""}${
                  marker && marker === flashedSymbol ? " code-line--flash" : ""
                }`}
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
