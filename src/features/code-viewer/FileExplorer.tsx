import { FileCode } from "lucide-react";
import { PROJECT } from "../../data/project";

/** Program asli hanya satu file; tidak ada file atau folder fiktif. */
export function FileExplorer() {
  return (
    <nav className="file-explorer" aria-label="Berkas proyek">
      <p className="file-explorer__label">Berkas proyek</p>
      <div className="file-explorer__item">
        <FileCode size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>{PROJECT.fileName}</span>
      </div>
    </nav>
  );
}
