import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyText } from "../../lib/clipboard";
import { highlightPython, type HighlightedLine } from "../../lib/python-highlighter";
import { PROJECT } from "../../data/project";

interface CodeBlockProps {
  code: string;
  fileName?: string;
}

type CopyState = "idle" | "copied" | "error";

function plainLines(code: string): HighlightedLine[] {
  return code.split("\n").map((line) => (line === "" ? [] : [{ content: line }]));
}

/**
 * Blok kode Konsep: header nama file + tombol Salin kotak kecil.
 * Highlight memakai Shiki yang sama dengan Code Viewer; teks kode
 * persis potongan perpustakaan.py dari data section.
 */
export function CodeBlock({ code, fileName = PROJECT.fileName }: CodeBlockProps) {
  const [lines, setLines] = useState<HighlightedLine[]>(() => plainLines(code));
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    highlightPython(code)
      .then((result) => {
        if (!cancelled) setLines(result);
      })
      .catch(() => {
        if (!cancelled) setLines(plainLines(code));
      });
    return () => {
      cancelled = true;
    };
  }, [code]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const ok = await copyText(code);
    if (ok) {
      setCopyState("copied");
      timerRef.current = window.setTimeout(() => {
        setCopyState("idle");
        timerRef.current = null;
      }, 1500);
    } else {
      setCopyState("error");
    }
  };

  return (
    <div className="code-block">
      <div className="code-block__bar">
        <span className="code-block__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-block__file">{fileName}</span>
        <span className="sr-only" role="status" aria-live="polite">
          {copyState === "copied" ? "Kode tersalin" : ""}
        </span>
        <button
          type="button"
          className="code-block__copy"
          onClick={handleCopy}
          aria-label={`Salin potongan kode ${fileName}`}
        >
          {copyState === "copied" ? (
            <Check size={14} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{copyState === "copied" ? "Tersalin" : "Salin"}</span>
        </button>
      </div>
      {copyState === "error" ? (
        <p role="alert" className="copy-feedback copy-feedback--error code-block__error">
          Tidak bisa menyalin. Pilih kode lalu salin manual.
        </p>
      ) : null}
      <pre tabIndex={0} aria-label="Potongan kode perpustakaan.py">
        <code>
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="code-block__line">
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
          ))}
        </code>
      </pre>
    </div>
  );
}
