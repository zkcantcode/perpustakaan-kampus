import type { CSSProperties } from "react";
import type { Exchange } from "../../lib/library-engine";

interface TerminalExchangeViewProps {
  exchange: Exchange;
  showPrompt?: boolean;
  animated?: boolean;
  startIndex?: number;
}

/** Menampilkan satu pertukaran terminal: prompt, input yang diketik, lalu keluaran program. */
export function TerminalExchangeView({
  exchange,
  showPrompt = true,
  animated = false,
  startIndex = 0,
}: TerminalExchangeViewProps) {
  let cursor = startIndex;
  const promptIndex = cursor;
  if (showPrompt) cursor += 1;

  return (
    <div className="terminal-exchange">
      {showPrompt ? (
        <div
          className={`terminal-input-line${animated ? " terminal-stream-line" : ""}`}
          style={animated ? ({ "--term-line": promptIndex } as CSSProperties) : undefined}
        >
          <span className="terminal-prompt">{exchange.prompt}</span>
          <span className="terminal-echo">{exchange.input}</span>
        </div>
      ) : null}
      {exchange.output.map((line, index) => {
        const lineIndex = cursor + index;
        return (
          <div
            key={index}
            className={`terminal-output-line${animated ? " terminal-stream-line" : ""}`}
            style={animated ? ({ "--term-line": lineIndex } as CSSProperties) : undefined}
          >
            {line === "" ? "\u00A0" : line}
          </div>
        );
      })}
    </div>
  );
}
