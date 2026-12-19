import { useEffect, useRef, type FormEvent } from "react";
import { RotateCcw } from "lucide-react";
import type { Exchange, SessionState } from "../../lib/library-engine";
import { initialOutput } from "../../lib/library-engine";
import { TerminalExchangeView } from "../../components/ui/TerminalExchangeView";
import { QuickActions } from "./QuickActions";

export interface TranscriptEntry {
  id: number;
  exchange: Exchange;
}

interface TerminalPaneProps {
  session: SessionState;
  entries: readonly TranscriptEntry[];
  prompt: string | null;
  input: string;
  resetKey: number;
  onInputChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onQuickSend: (value: string) => void;
  onReset: () => void;
}

const BANNER_LINES = initialOutput();

export function TerminalPane({
  session,
  entries,
  prompt,
  input,
  resetKey,
  onInputChange,
  onSubmit,
  onQuickSend,
  onReset,
}: TerminalPaneProps) {
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [entries.length, prompt, input]);

  useEffect(() => {
    if (resetKey > 0) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [resetKey]);

  return (
    <section className="terminal-pane" aria-label="Terminal simulasi">
      <div
        ref={logRef}
        className="terminal-log"
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Keluaran terminal"
        tabIndex={0}
      >
        {BANNER_LINES.map((line, index) => (
          <div key={`banner-${index}`} className="terminal-output-line terminal-banner">
            {line === "" ? "\u00A0" : line}
          </div>
        ))}
        {entries.map((entry) => (
          <TerminalExchangeView key={entry.id} exchange={entry.exchange} />
        ))}
        {/* Baris prompt aktif tampil di log seperti terminal asli,
            termasuk echo ketikan pengguna secara real-time. */}
        {prompt ? (
          <div className="terminal-input-line" aria-hidden="true">
            <span className="terminal-prompt">{prompt}</span>
            <span className="terminal-echo">{input}</span>
          </div>
        ) : null}
      </div>

      <form className="terminal-form" onSubmit={onSubmit}>
        {prompt ? (
          <>
            <label htmlFor="terminal-input" className="sr-only">
              {prompt}
            </label>
            <div className="terminal-input-row">
              <input
                id="terminal-input"
                ref={inputRef}
                className="terminal-input"
                type="text"
                value={input}
                onChange={(event) => onInputChange(event.target.value)}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="send"
              />
              <button type="submit" className="terminal-send">
                Kirim
              </button>
            </div>
            <QuickActions session={session} onSend={onQuickSend} />
          </>
        ) : (
          <p className="terminal-closed-note">
            Program sudah ditutup. Pilih Mulai dari awal untuk mencoba lagi.
          </p>
        )}

        <div className="terminal-reset-row">
          <button type="button" className="terminal-reset" onClick={onReset}>
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            Mulai dari awal
          </button>
        </div>
      </form>
    </section>
  );
}
