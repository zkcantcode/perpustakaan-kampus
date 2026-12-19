import { FileCode, Hash } from "lucide-react";
import { PROJECT } from "../../data/project";
import { CODE_MARKERS } from "./code-markers";

interface FileExplorerProps {
  activeSymbol?: string | null;
  onJumpToSymbol?: (symbol: string) => void;
  disabled?: boolean;
}

/** Program asli hanya satu file; outline simbol memudahkan lompat ke fungsi penting. */
export function FileExplorer({ activeSymbol, onJumpToSymbol, disabled }: FileExplorerProps) {
  return (
    <nav className="file-explorer" aria-label="Berkas proyek dan simbol penting">
      <p className="file-explorer__label">Berkas proyek</p>
      <div className="file-explorer__item">
        <FileCode size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>{PROJECT.fileName}</span>
      </div>

      {onJumpToSymbol ? (
        <div className="file-outline">
          <p className="file-outline__label">Lompat ke simbol</p>
          <ul className="file-outline__list">
            {CODE_MARKERS.map((symbol) => (
              <li key={symbol}>
                <button
                  type="button"
                  className="file-outline__btn"
                  data-active={activeSymbol === symbol ? "true" : "false"}
                  disabled={disabled}
                  onClick={() => onJumpToSymbol(symbol)}
                >
                  <Hash size={12} strokeWidth={2} aria-hidden="true" />
                  <span>{symbol}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
