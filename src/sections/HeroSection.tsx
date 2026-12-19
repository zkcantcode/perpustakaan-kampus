import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Bookmark, ListOrdered, Users } from "lucide-react";
import { PROJECT } from "../data/project";
import { useMagnetic } from "../hooks/useMagnetic";
import { CatalogCard } from "../features/catalog-card/CatalogCard";
import { Button } from "../components/ui/Button";
import { CellTicker } from "../components/ui/CellTicker";
import { SectionTitle } from "../components/ui/SectionTitle";
import { PageContainer } from "../components/layout/PageContainer";

interface HeroSectionProps {
  onOpenViewer: (tab: "kode" | "live") => void;
}

const TICKER_ITEMS = [
  {
    label: "5 Buku",
    href: "#konsep",
    icon: <BookOpen size={13} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    label: "5 Anggota",
    href: "#anggota",
    icon: <Users size={13} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    label: "3 Maks. Pinjaman",
    href: "#aturan",
    icon: <Bookmark size={13} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    label: "4 Langkah",
    href: "#cara-kerja",
    icon: <ListOrdered size={13} strokeWidth={1.75} aria-hidden="true" />,
  },
] as const;

export function HeroSection({ onOpenViewer }: HeroSectionProps) {
  const liveBtnRef = useMagnetic<HTMLSpanElement>(3.5);
  const codeBtnRef = useMagnetic<HTMLSpanElement>(3.5);

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <PageContainer>
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="hero-head">
              <SectionTitle
                id="hero-title"
                lines={["PERPUSTAKAAN KAMPUS,", "SATU TERMINAL."]}
                as="h1"
                variant="hero"
                animated
              />
            </div>

            <p className="type-lede hero-desc" data-reveal>
              {PROJECT.hero.description}
            </p>
            <div className="hero-actions" data-reveal>
              <span ref={liveBtnRef} className="magnetic-wrap">
                <Button variant="solid" className="btn--down w-full" onClick={() => onOpenViewer("live")}>
                  Coba Live Preview
                  <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
                </Button>
              </span>
              <span ref={codeBtnRef} className="magnetic-wrap">
                <Button variant="outline" className="btn--diag w-full" onClick={() => onOpenViewer("kode")}>
                  Lihat kode
                  <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
                </Button>
              </span>
              <a href="#anggota" className="btn btn-outline">
                Kenali anggota
                <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-terminal" data-reveal>
            <CatalogCard />
          </div>
        </div>

        <div className="hero-ticker" data-reveal aria-label="Ringkasan data program">
          <p className="sr-only">5 buku, 5 anggota, maksimal 3 pinjaman, 4 langkah.</p>
          <CellTicker items={TICKER_ITEMS} />
        </div>
      </PageContainer>
    </section>
  );
}
