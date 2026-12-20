import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { FluentBackdrop } from "../components/ui/FluentBackdrop";
import { CursorEffect } from "../components/ui/CursorEffect";
import { BackToTop } from "../components/ui/BackToTop";
import { SiteHeader } from "../components/layout/SiteHeader";
import { NAV_ITEMS } from "../data/navigation";
import type { ViewerTab } from "../features/code-viewer/CodeViewerHeader";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
import { ConceptSection } from "../sections/ConceptSection";
import { FlowSection } from "../sections/FlowSection";
import { HeroSection } from "../sections/HeroSection";
import { MembersSection } from "../sections/MembersSection";
import { ProjectSection } from "../sections/ProjectSection";
import { RulesSection } from "../sections/RulesSection";
import { ThankYouSection } from "../sections/ThankYouSection";

const CodeViewerDialog = lazy(() =>
  import("../features/code-viewer/CodeViewerDialog").then((mod) => ({
    default: mod.CodeViewerDialog,
  })),
);

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const { mode: themeMode, resolved: resolvedTheme, setMode: setThemeMode } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (typeof window.matchMedia === "function") {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    }
    if (typeof IntersectionObserver === "undefined") return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (elements.length === 0) return;
    const counts = new Map<Element, number>();
    elements.forEach((element) => {
      const parent = element.parentElement ?? element;
      const seen = counts.get(parent) ?? 0;
      element.style.transitionDelay = `${seen * 80}ms`;
      counts.set(parent, seen + 1);
      element.classList.add("reveal-armed");
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  // Tetap ter-mount setelah pertama dibuka agar sesi Live Preview bertahan.
  const [viewerMounted, setViewerMounted] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerTab, setViewerTab] = useState<ViewerTab>("live");
  const [viewerOrigin, setViewerOrigin] = useState<HTMLElement | null>(null);

  const openViewer = useCallback((tab: ViewerTab, origin?: HTMLElement | null) => {
    setViewerOrigin(origin ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null));
    setViewerTab(tab);
    setViewerMounted(true);
    setViewerOpen(true);
  }, []);

  const closeViewer = useCallback(() => {
    setViewerOpen(false);
  }, []);

  const openLivePreview = useCallback(
    (origin?: HTMLElement | null) => openViewer("live", origin),
    [openViewer],
  );

  return (
    <div id="top" className="page-frame">
      <FluentBackdrop />

      <a href="#konten" className="skip-link">
        Lompat ke konten
      </a>

      <SiteHeader
        activeSection={activeSection}
        themeMode={themeMode}
        resolvedTheme={resolvedTheme}
        onThemeChange={setThemeMode}
        onOpenLivePreview={openLivePreview}
      />

      <main id="konten" tabIndex={-1}>
        <HeroSection onOpenViewer={openViewer} />
        <FlowSection />
        <RulesSection />
        <ConceptSection />
        <ProjectSection onOpenViewer={openViewer} />
        <MembersSection />
        <ThankYouSection />
      </main>

      {viewerMounted ? (
        <Suspense fallback={null}>
          <CodeViewerDialog
            open={viewerOpen}
            activeTab={viewerTab}
            originElement={viewerOrigin}
            onTabChange={setViewerTab}
            onClose={closeViewer}
          />
        </Suspense>
      ) : null}

      <CursorEffect />
      <BackToTop />
    </div>
  );
}
