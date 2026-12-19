import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyText } from "../../lib/clipboard";
import { highlightPython, type HighlightedLine } from "../../lib/python-highlighter";
import { PROJECT } from "../../data/project";

interface CodeBlockProps {
  code: string;
  fileName?: string;
  highlightedLines?: readonly number[];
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
export function CodeBlock({
  code,
  fileName = PROJECT.fileName,
  highlightedLines,
}: CodeBlockProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<HighlightedLine[]>(() => plainLines(code));
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [nearViewport, setNearViewport] = useState<boolean>(
    () => typeof IntersectionObserver === "undefined",
  );
  const timerRef = useRef<number | null>(null);

  // Tunda pemuatan Shiki (~261 kB) sampai blok kode mendekati viewport
  // agar initial load di perangkat mobile tidak terbebani.
  useEffect(() => {
    if (nearViewport) return;
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [nearViewport]);

  useEffect(() => {
    if (!nearViewport) return;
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
  }, [code, nearViewport]);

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

  const activeLineSet =
    highlightedLines && highlightedLines.length > 0 ? new Set(highlightedLines) : null;

  return (
    <div ref={rootRef} className={`code-block${activeLineSet ? " code-block--focusing" : ""}`}>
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
          data-copied={copyState === "copied" ? "true" : "false"}
          onClick={handleCopy}
          aria-label={`Salin potongan kode ${fileName}`}
        >
          <span className="copy-morph" aria-hidden="true">
            <span className="copy-morph__icon copy-morph__icon--copy">
              <Copy size={14} strokeWidth={1.75} />
            </span>
            <span className="copy-morph__icon copy-morph__icon--check">
              <Check size={14} strokeWidth={2.2} />
            </span>
          </span>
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
          {lines.map((line, lineIndex) => {
            const lineNumber = lineIndex + 1;
            const isHighlighted = activeLineSet?.has(lineNumber) ?? false;
            return (
              <span
                key={lineIndex}
                className={`code-block__line${isHighlighted ? " code-block__line--active" : ""}`}
              >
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
            );
          })}
        </code>
      </pre>
    </div>
  );
}
