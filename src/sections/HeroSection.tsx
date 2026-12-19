import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Bookmark, ListOrdered, Users } from "lucide-react";
import { PROJECT } from "../data/project";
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
    icon: <BookOpen size={13} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    label: "5 Anggota",
    icon: <Users size={13} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    label: "3 Maks. Pinjaman",
    icon: <Bookmark size={13} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    label: "4 Langkah",
    icon: <ListOrdered size={13} strokeWidth={1.75} aria-hidden="true" />,
  },
] as const;

export function HeroSection({ onOpenViewer }: HeroSectionProps) {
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
              <Button variant="solid" onClick={() => onOpenViewer("live")}>
                Coba Live Preview
                <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
              </Button>
              <Button variant="outline" onClick={() => onOpenViewer("kode")}>
                Lihat kode
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </Button>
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
