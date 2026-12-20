import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, ChevronRight, Copy, GitBranch, Play } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Dialog } from "../../components/ui/Dialog";
import { PROJECT } from "../../data/project";
import { copyText } from "../../lib/clipboard";
import { highlightPython, type HighlightedLine } from "../../lib/python-highlighter";
import { CodeEditor } from "./CodeEditor";
import { CodeViewerHeader, type ViewerTab } from "./CodeViewerHeader";
import { FileExplorer } from "./FileExplorer";
import { LivePreview } from "../live-preview/LivePreview";

interface CodeViewerDialogProps {
  open: boolean;
  activeTab: ViewerTab;
  originElement?: HTMLElement | null;
  onTabChange: (tab: ViewerTab) => void;
  onClose: () => void;
}

type CopyState = "idle" | "copied" | "error";
type SourceStatus = "loading" | "ready" | "error";

const SOURCE_URL = `${import.meta.env.BASE_URL}source/perpustakaan.py`;

function plainLines(code: string): HighlightedLine[] {
  return code.split("\n").map((line) => (line === "" ? [] : [{ content: line }]));
}

export function CodeViewerDialog({
  open,
  activeTab,
  originElement,
  onTabChange,
  onClose,
}: CodeViewerDialogProps) {
  const [status, setStatus] = useState<SourceStatus>("loading");
  const [fetchAttempt, setFetchAttempt] = useState(0);
  const [source, setSource] = useState<string | null>(null);
  const [lines, setLines] = useState<HighlightedLine[] | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [filesOpen, setFilesOpen] = useState(false);
  const [activeSymbol, setActiveSymbol] = useState<string | null>(null);
  const [flashedSymbol, setFlashedSymbol] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const flashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(SOURCE_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((text) => {
        if (cancelled) return;
        setSource(text);
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [fetchAttempt]);

  const handleRetryFetch = () => {
    setStatus("loading");
    setFetchAttempt((count) => count + 1);
  };

  useEffect(() => {
    if (source === null) return;
    let cancelled = false;

    highlightPython(source)
      .then((result) => {
        if (!cancelled) setLines(result);
      })
      .catch(() => {
        if (!cancelled) setLines(plainLines(source));
      });

    return () => {
      cancelled = true;
    };
  }, [source]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  const handleJumpToSymbol = (symbol: string) => {
    setActiveSymbol(symbol);
    setFilesOpen(false);
    const target = document.getElementById(`kode-${symbol}`);
    if (target) {
      const reduce =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    setFlashedSymbol(null);
    window.requestAnimationFrame(() => {
      setFlashedSymbol(symbol);
      flashTimerRef.current = window.setTimeout(() => {
        setFlashedSymbol(null);
        flashTimerRef.current = null;
      }, 1100);
    });
  };

  const handleCopy = async () => {
    if (source === null) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    const ok = await copyText(source);
    if (ok) {
      setCopyState("copied");
      copyTimerRef.current = window.setTimeout(() => {
        setCopyState("idle");
        copyTimerRef.current = null;
      }, 1800);
    } else {
      setCopyState("error");
    }
  };

  const loading = status === "loading" || (status === "ready" && lines === null);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      originElement={originElement}
      labelledBy="code-viewer-title"
      panelClassName="dialog-panel--viewer"
    >
      <CodeViewerHeader
        activeTab={activeTab}
        onTabChange={onTabChange}
        onClose={onClose}
        titleId="code-viewer-title"
      />

      <div className="dialog-body">
        <div
          id="viewer-panel-kode"
          role="tabpanel"
          aria-labelledby="viewer-tab-kode"
          className={`${activeTab === "kode" ? "flex animate-tab" : "hidden"} min-h-0 min-w-0 flex-1 flex-col`}
        >
          <div className="viewer-mobile-files">
            <button
              type="button"
              className="viewer-mobile-files__toggle"
              aria-expanded={filesOpen}
              aria-controls="viewer-mobile-file-list"
              onClick={() => setFilesOpen((value) => !value)}
            >
              <span>Berkas proyek</span>
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="viewer-filename">{PROJECT.fileName}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`transition-transform duration-150 ${filesOpen ? "rotate-180" : ""}`}
                />
              </span>
            </button>
            {filesOpen ? (
              <div
                id="viewer-mobile-file-list"
                className="viewer-mobile-file-list border-t border-line"
              >
                <FileExplorer
                  activeSymbol={activeSymbol}
                  onJumpToSymbol={handleJumpToSymbol}
                  disabled={loading || status === "error"}
                />
              </div>
            ) : null}
          </div>

          <div className="viewer-code-layout">
            <aside className="viewer-sidebar">
              <FileExplorer
                activeSymbol={activeSymbol}
                onJumpToSymbol={handleJumpToSymbol}
                disabled={loading || status === "error"}
              />
            </aside>

            <div className="viewer-workspace">
              <div className="viewer-toolbar">
                <div className="viewer-tab-pill">
                  <span className="file-badge" aria-hidden="true">
                    PY
                  </span>
                  <span className="viewer-filename">{PROJECT.fileName}</span>
                </div>
                <div className="viewer-toolbar__actions">
                  <span className="sr-only" role="status" aria-live="polite">
                    {copyState === "copied" ? "Kode tersalin" : ""}
                  </span>
                  <Button
                    variant="secondary"
                    size="sm"
                    data-copied={copyState === "copied" ? "true" : "false"}
                    onClick={handleCopy}
                    disabled={source === null}
                  >
                    <span className="copy-morph copy-morph--md" aria-hidden="true">
                      <span className="copy-morph__icon copy-morph__icon--copy">
                        <Copy size={14} strokeWidth={1.85} />
                      </span>
                      <span className="copy-morph__icon copy-morph__icon--check">
                        <Check size={14} strokeWidth={2.2} />
                      </span>
                    </span>
                    {copyState === "copied" ? "Tersalin" : "Salin kode"}
                  </Button>
                  <button
                    type="button"
                    className="viewer-run-btn"
                    onClick={() => onTabChange("live")}
                  >
                    <Play size={12} fill="currentColor" aria-hidden="true" />
                    <span>Jalankan</span>
                  </button>
                </div>
              </div>

              <div className="viewer-breadcrumbs" aria-hidden="true">
                <span>perpustakaan-kampus</span>
                <ChevronRight size={12} strokeWidth={2} />
                <span className="viewer-breadcrumbs__current">{PROJECT.fileName}</span>
                {activeSymbol ? (
                  <>
                    <ChevronRight size={12} strokeWidth={2} />
                    <span className="viewer-breadcrumbs__symbol">{activeSymbol}</span>
                  </>
                ) : null}
              </div>

              {copyState === "error" ? (
                <p role="alert" className="copy-feedback copy-feedback--error px-4 py-2">
                  Tidak bisa menyalin. Pilih kode lalu salin manual.
                </p>
              ) : null}

              <CodeEditor
                lines={lines}
                loading={loading}
                error={status === "error"}
                onRetry={handleRetryFetch}
                flashedSymbol={flashedSymbol}
              />
            </div>
          </div>
        </div>

        <div
          id="viewer-panel-live"
          role="tabpanel"
          aria-labelledby="viewer-tab-live"
          className={`${activeTab === "live" ? "flex animate-tab" : "hidden"} min-h-0 min-w-0 flex-1 flex-col`}
        >
          <LivePreview />
        </div>
      </div>

      <footer className="ide-statusbar" aria-hidden="true">
        <div className="ide-statusbar__left">
          <span className="ide-statusbar__branch">
            <GitBranch size={11} strokeWidth={2} />
            main
          </span>
          <span className="ide-statusbar__ok">
            <Check size={11} strokeWidth={2.4} />
            {PROJECT.fileName}
          </span>
          <span className="ide-statusbar__badge">Kelompok {PROJECT.group}</span>
        </div>
        <div className="ide-statusbar__right">
          {lines ? <span>{lines.length} baris</span> : null}
          <span className="ide-statusbar__hide-sm">Spaces: 4</span>
          <span className="ide-statusbar__hide-sm">UTF-8</span>
          <span className="ide-statusbar__lang">Python 3</span>
        </div>
      </footer>
    </Dialog>
  );
}
