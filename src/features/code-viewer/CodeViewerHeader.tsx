import { Code, Eye, Terminal, X } from "lucide-react";
import type { KeyboardEvent } from "react";

export type ViewerTab = "kode" | "live";

interface CodeViewerHeaderProps {
  activeTab: ViewerTab;
  onTabChange: (tab: ViewerTab) => void;
  onClose: () => void;
  titleId: string;
}

const TABS: readonly { id: ViewerTab; label: string }[] = [
  { id: "kode", label: "Kode" },
  { id: "live", label: "Live Preview" },
];

export function CodeViewerHeader({
  activeTab,
  onTabChange,
  onClose,
  titleId,
}: CodeViewerHeaderProps) {
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TABS.length - 1;
    else return;
    event.preventDefault();
    const target = TABS[next];
    onTabChange(target.id);
    document.getElementById(`viewer-tab-${target.id}`)?.focus();
  };

  return (
    <header className="dialog-header">
      <div className="dialog-brand">
        <span className="dialog-brand__icon" aria-hidden="true">
          <Terminal size={14} strokeWidth={2.3} />
        </span>
        <h2 id={titleId} className="dialog-title">
          Perpustakaan Kampus
        </h2>
      </div>

      <div
        className="dialog-tabs"
        role="tablist"
        aria-label="Tampilan proyek"
        data-active={activeTab}
      >
        <span className="dialog-tabs__thumb" aria-hidden="true" />
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            id={`viewer-tab-${tab.id}`}
            type="button"
            role="tab"
            className="dialog-tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`viewer-panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => onTabChange(tab.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            {tab.id === "kode" ? (
              <Code size={15} strokeWidth={1.85} aria-hidden="true" />
            ) : (
              <Eye size={15} strokeWidth={1.85} aria-hidden="true" />
            )}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="icon-btn dialog-close"
        onClick={onClose}
        aria-label="Tutup Code Viewer"
      >
        <X size={18} strokeWidth={1.85} aria-hidden="true" />
      </button>
    </header>
  );
}
