import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BlueprintSpotlight } from "../components/ui/BlueprintSpotlight";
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

  // Reveal saat masuk viewport: elemen data-reveal disiapkan lalu dianimasikan
  // sekali. Pada prefers-reduced-motion tidak ada yang disiapkan (langsung terlihat).
  useEffect(() => {
    if (typeof window.matchMedia === "function") {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    }
    if (typeof IntersectionObserver === "undefined") return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (elements.length === 0) return;
    // Delay bertahap 80ms per elemen dalam induk yang sama.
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

  // Viewer baru di-mount saat pertama dibuka, lalu tetap ter-mount
  // agar state Live Preview (sesi engine) bertahan saat modal ditutup/dibuka lagi.
  const [viewerMounted, setViewerMounted] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerTab, setViewerTab] = useState<ViewerTab>("live");

  const openViewer = useCallback((tab: ViewerTab) => {
    setViewerTab(tab);
    setViewerMounted(true);
    setViewerOpen(true);
  }, []);

  const closeViewer = useCallback(() => {
    setViewerOpen(false);
  }, []);

  const openLivePreview = useCallback(() => openViewer("live"), [openViewer]);

  return (
    <div id="top" className="page-frame">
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
            onTabChange={setViewerTab}
            onClose={closeViewer}
          />
        </Suspense>
      ) : null}

      <BlueprintSpotlight />
      <CursorEffect />
      <BackToTop />
    </div>
  );
}
