import { Code2, Terminal } from "lucide-react";
import { PROJECT } from "../data/project";
import { PageContainer } from "../components/layout/PageContainer";
import { Accordion } from "../components/ui/Accordion";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ShowcaseTerminal } from "../features/project-showcase/ShowcaseTerminal";
import { ProjectSummaryContent } from "../features/project-summary/ProjectSummaryContent";

interface ProjectSectionProps {
  onOpenViewer: (tab: "kode" | "live", origin?: HTMLElement | null) => void;
}

export function ProjectSection({ onOpenViewer }: ProjectSectionProps) {
  return (
    <section id="proyek" aria-labelledby="proyek-heading" className="section-y">
      <PageContainer>
        <SectionHeading
          id="proyek-heading"
          nomor="04"
          label="Proyek"
          lines={["HASIL KERJA", "KELOMPOK KAMI"]}
          intro="Transkrip nyata dari engine yang sama dengan Live Preview, lalu coba sendiri tanpa memasang Python."
        />

        <div className="project-layout">
          <div className="project-panel">
            <div data-reveal>
              <ShowcaseTerminal />
            </div>
          </div>

          <div className="project-info" data-reveal>
            <h3 className="type-sub project-title">{PROJECT.name}</h3>
            <p className="project-desc">
              <span className="project-desc__text">{PROJECT.description}</span>
            </p>

            <dl className="project-meta">
              {PROJECT.metadata.map((item) => (
                <div key={item.label} className="project-meta__item">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="project-chips" aria-label="Tag proyek">
              <Chip tone="sky">PYTHON</Chip>
              <Chip tone="lime">CLI APP</Chip>
              <Chip tone="pink">KELOMPOK {PROJECT.group}</Chip>
            </div>

            <div className="project-actions">
              <Button
                variant="solid"
                onClick={(event) => onOpenViewer("live", event.currentTarget)}
              >
                <Terminal size={17} strokeWidth={2} aria-hidden="true" />
                Coba Live Preview
              </Button>
              <Button
                variant="outline"
                onClick={(event) => onOpenViewer("kode", event.currentTarget)}
              >
                <Code2 size={17} strokeWidth={2} aria-hidden="true" />
                Lihat kode
              </Button>
            </div>

            <Accordion title="Lihat ringkasan">
              <ProjectSummaryContent />
            </Accordion>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
