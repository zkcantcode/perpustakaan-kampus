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
      </PageContainer>
    </section>
  );
}
