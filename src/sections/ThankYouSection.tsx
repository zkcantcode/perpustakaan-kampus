import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "../components/layout/PageContainer";
import { SiteFooter } from "../components/layout/SiteFooter";
import { Eyebrow } from "../components/ui/Eyebrow";
import { SectionTitle } from "../components/ui/SectionTitle";

export function ThankYouSection() {
  return (
    <section id="terima-kasih" aria-labelledby="terima-kasih-heading" className="closing-section">
      <PageContainer>
        <div className="closing-head" data-reveal>
          <Eyebrow nomor="06" label="Terima kasih" />
          <SectionTitle
            id="terima-kasih-heading"
            lines={["TERIMA KASIH", "ATAS PERHATIANNYA"]}
            variant="closing"
          />
        </div>
        <SiteFooter />
        <aside
          aria-labelledby="edition-switch-heading"
          className="edition-banner"
          data-reveal
        >
          <div className="edition-banner__copy">
            <p className="eyebrow edition-banner__eyebrow">
              <span className="eyebrow__sq" aria-hidden="true" />
              <span className="eyebrow__group">
                <span>Pendekatan desain alternatif</span>
                <span aria-hidden="true">/</span>
                <span className="edition-banner__num">01</span>
              </span>
            </p>
            <h2 id="edition-switch-heading" className="edition-banner__title">
              KESEDERHANAAN DALAM SETIAP BENTUK.
            </h2>
            <p className="edition-banner__desc">
              Jelajahi Edisi Geometris dengan susunan grid yang terstruktur, bentuk tegas, dan
              perpaduan warna hitam-putih.
            </p>
            <p className="edition-banner__badge">
              GRID GEOMETRIS · BENTUK KOTAK · MONOKROM
            </p>
          </div>
          <div className="edition-banner__action">
            <a href="https://perpuskampus.site" className="btn btn-solid">
              Jelajahi Edisi Geometris
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </PageContainer>
    </section>
  );
}
