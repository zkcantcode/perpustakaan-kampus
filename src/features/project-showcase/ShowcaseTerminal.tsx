import { useEffect, useRef, useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";
import { initialOutput, runScript } from "../../lib/library-engine";
import { TerminalWindow } from "../../components/ui/TerminalWindow";

/**
 * Transkrip showcase dijalankan oleh engine yang sama dengan Live Preview:
 * masuk sebagai Naja, cari buku, pinjam satu buku, lihat Pinjaman saya, lalu keluar.
 * Tombol "Putar ulang" memutar kembali baris yang sudah ada tanpa mengubah isinya.
 */
const SHOWCASE_INPUTS = ["Naja", "1", "dasar", "2", "1", "3", "0", "keluar"];
const showcase = runScript(SHOWCASE_INPUTS);
const BANNER_LINES = initialOutput();

type TranscriptLine =
  | { kind: "banner" | "output"; text: string }
  | { kind: "input"; prompt: string; input: string };

function buildTranscript(): TranscriptLine[] {
  const lines: TranscriptLine[] = [];
  for (const line of BANNER_LINES) {
    lines.push({ kind: "banner", text: line === "" ? "\u00A0" : line });
  }
  for (const exchange of showcase.exchanges) {
    lines.push({ kind: "input", prompt: exchange.prompt, input: exchange.input });
    for (const line of exchange.output) {
      lines.push({ kind: "output", text: line === "" ? "\u00A0" : line });
    }
  }
  return lines;
}

const TRANSCRIPT = buildTranscript();
const LINE_STAGGER_MS = 45;
const REPLAY_DURATION_MS = 560 + TRANSCRIPT.length * LINE_STAGGER_MS;

export function ShowcaseTerminal() {
  const [replaying, setReplaying] = useState(false);
  const timerRef = useRef<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleReplay = () => {
    if (replaying) return;
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      // Tanpa animasi: transkrip sudah utuh, cukup kembali ke baris pertama.
      return;
    }
    setReplaying(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setReplaying(false);
      timerRef.current = null;
    }, REPLAY_DURATION_MS);
  };

  return (
    <TerminalWindow
      title="PERPUSTAKAAN KAMPUS · PYTHON CLI"
      badge={
        <span className="status-ready">
          <span className="status-ready__dot" aria-hidden="true" />
          READY
        </span>
      }
      actions={
        <button
          type="button"
          className="showcase-replay"
          onClick={handleReplay}
          aria-disabled={replaying}
          aria-busy={replaying}
          aria-label={
            replaying
              ? "Memutar ulang transkrip sesi"
              : "Putar ulang transkrip sesi dari awal"
          }
        >
          <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
          <span>{replaying ? "Memutar…" : "Putar ulang"}</span>
        </button>
      }
      className={`showcase-terminal${replaying ? " showcase-terminal--replaying" : ""}`}
      ariaLabel="Transkrip sesi terminal: masuk sebagai Naja, cari buku, pinjam satu buku, lihat pinjaman saya"
      regionTabIndex={0}
      bodyRef={bodyRef}
      bodyClassName="showcase-terminal__body"
    >
      {TRANSCRIPT.map((line, index) => {
        const style = { "--line-index": index } as CSSProperties;
        if (line.kind === "input") {
          return (
            <div key={index} style={style} className="terminal-input-line showcase-line">
              <span className="terminal-prompt">{line.prompt}</span>
              <span className="terminal-echo">{line.input}</span>
            </div>
          );
        }
        return (
          <div
            key={index}
            style={style}
            className={`terminal-output-line showcase-line${
              line.kind === "banner" ? " terminal-banner" : ""
            }`}
          >
            {line.text}
          </div>
        );
      })}
    </TerminalWindow>
  );
}
