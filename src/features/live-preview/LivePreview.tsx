import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  createSession,
  getPrompt,
  step,
  type SessionState,
} from "../../lib/library-engine";
import { DataPanel } from "./DataPanel";
import { TerminalPane, type TranscriptEntry } from "./TerminalPane";

type MobilePane = "terminal" | "data";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Live Preview: UI hanya merender output engine murni dan meneruskan input.
 * Tidak ada data yang disimpan ke storage; memuat ulang halaman mengembalikan seed.
 */
export function LivePreview() {
  const [session, setSession] = useState<SessionState>(() => createSession());
  const [entries, setEntries] = useState<TranscriptEntry[]>([]);
  const [input, setInput] = useState("");
  const [mobilePane, setMobilePane] = useState<MobilePane>("terminal");
  const [resetKey, setResetKey] = useState(0);
  const [changedIds, setChangedIds] = useState<ReadonlySet<number>>(() => new Set<number>());

  const nextIdRef = useRef(0);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const prompt = getPrompt(session);

  const send = (raw: string) => {
    const currentPrompt = getPrompt(session);
    if (currentPrompt === null) return;

    const result = step(session, raw);
    setSession(result.state);
    setEntries((previous) => [
      ...previous,
      {
        id: nextIdRef.current++,
        exchange: { prompt: currentPrompt, input: raw, output: result.output },
      },
    ]);
    setInput("");

    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = null;
    }

    const changed = new Set<number>();
    const previousStok = session.stokBuku;
    const nextStok = result.state.stokBuku;
    const limit = Math.min(previousStok.length, nextStok.length);
    for (let index = 0; index < limit; index += 1) {
      if (previousStok[index] !== nextStok[index]) {
        changed.add(index + 1);
      }
    }
    for (let index = previousStok.length; index < nextStok.length; index += 1) {
      changed.add(index + 1);
    }

    if (changed.size > 0 && !prefersReducedMotion()) {
      setChangedIds(changed);
      highlightTimerRef.current = window.setTimeout(() => {
        setChangedIds(new Set<number>());
        highlightTimerRef.current = null;
      }, 650);
    } else {
      setChangedIds(new Set<number>());
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    send(input);
  };

  const handleReset = () => {
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = null;
    }
    setSession(createSession());
    setEntries([]);
    setInput("");
    setChangedIds(new Set<number>());
    setMobilePane("terminal");
    setResetKey((value) => value + 1);
  };

  const selectMobilePane = (pane: MobilePane, focusTab = false) => {
    setMobilePane(pane);
    if (focusTab) {
      document.getElementById(`live-tab-${pane}`)?.focus();
    }
  };

  const handleLiveTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    pane: MobilePane,
  ) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectMobilePane(pane === "terminal" ? "data" : "terminal", true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectMobilePane("terminal", true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectMobilePane("data", true);
    }
  };

  return (
    <div className="live-preview">
      <div
        className="live-tabs"
        role="tablist"
        aria-label="Tampilan Live Preview"
        data-active={mobilePane}
      >
        <span className="live-tabs__thumb" aria-hidden="true" />
        <button
          id="live-tab-terminal"
          type="button"
          role="tab"
          className="live-tab"
          aria-selected={mobilePane === "terminal"}
          aria-controls="live-panel-terminal"
          tabIndex={mobilePane === "terminal" ? 0 : -1}
          onClick={() => selectMobilePane("terminal")}
          onKeyDown={(event) => handleLiveTabKeyDown(event, "terminal")}
        >
          Terminal
        </button>
        <button
          id="live-tab-data"
          type="button"
          role="tab"
          className="live-tab"
          aria-selected={mobilePane === "data"}
          aria-controls="live-panel-data"
          tabIndex={mobilePane === "data" ? 0 : -1}
          onClick={() => selectMobilePane("data")}
          onKeyDown={(event) => handleLiveTabKeyDown(event, "data")}
        >
          Data
        </button>
      </div>

      <div className="live-body">
        <div
          id="live-panel-terminal"
          role="tabpanel"
          aria-labelledby="live-tab-terminal"
          className={`${mobilePane === "terminal" ? "flex" : "hidden"} min-h-0 min-w-0 flex-1 min-[900px]:flex`}
        >
          <TerminalPane
            session={session}
            entries={entries}
            prompt={prompt}
            input={input}
            resetKey={resetKey}
            onInputChange={setInput}
            onSubmit={handleSubmit}
            onQuickSend={send}
            onReset={handleReset}
          />
        </div>
        <div
          id="live-panel-data"
          role="tabpanel"
          aria-labelledby="live-tab-data"
          className={`${mobilePane === "data" ? "flex" : "hidden"} min-h-0 min-w-0 flex-1 min-[900px]:flex min-[900px]:flex-none`}
        >
          <DataPanel session={session} changedIds={changedIds} />
        </div>
      </div>
    </div>
  );
}
