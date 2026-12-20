import { ChevronDown, Hash } from "lucide-react";
import { PROJECT } from "../../data/project";
import { CODE_MARKERS } from "./code-markers";

interface FileExplorerProps {
  activeSymbol?: string | null;
  onJumpToSymbol?: (symbol: string) => void;
  disabled?: boolean;
}

export function FileExplorer({ activeSymbol, onJumpToSymbol, disabled }: FileExplorerProps) {
  return (
    <nav className="file-explorer" aria-label="Berkas proyek dan simbol penting">
      <p className="file-explorer__label">Explorer</p>
      <div className="file-explorer__root" aria-hidden="true">
        <ChevronDown size={13} strokeWidth={2.2} />
        <span>PERPUSTAKAAN-KAMPUS</span>
      </div>
      <div className="file-explorer__item">
        <span className="file-explorer__pill" aria-hidden="true" />
        <span className="file-badge" aria-hidden="true">
          PY
        </span>
        <span className="file-explorer__name">{PROJECT.fileName}</span>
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

      <div className="file-explorer__card" aria-hidden="true">
        <div className="file-explorer__card-head">
          <span>Python Engine</span>
          <span className="file-explorer__card-status">
            <i />
            Aktif
          </span>
        </div>
        <p className="file-explorer__card-desc">
          Source code asli Kelompok {PROJECT.group}, disorot dengan tema Fluent Studio.
        </p>
      </div>
    </nav>
  );
}
