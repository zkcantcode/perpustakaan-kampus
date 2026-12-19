import type { Exchange } from "../../lib/library-engine";

interface TerminalExchangeViewProps {
  exchange: Exchange;
  showPrompt?: boolean;
}

/** Menampilkan satu pertukaran terminal: prompt, input yang diketik, lalu keluaran program. */
export function TerminalExchangeView({ exchange, showPrompt = true }: TerminalExchangeViewProps) {
  return (
    <div className="terminal-exchange">
      {showPrompt ? (
        <div className="terminal-input-line">
          <span className="terminal-prompt">{exchange.prompt}</span>
          <span className="terminal-echo">{exchange.input}</span>
        </div>
      ) : null}
      {exchange.output.map((line, index) => (
        <div key={index} className="terminal-output-line">
          {line === "" ? "\u00A0" : line}
        </div>
      ))}
    </div>
  );
}
