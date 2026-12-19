import { MEMBERS } from "../data/members";
import { PROJECT } from "../data/project";
import { PageContainer } from "../components/layout/PageContainer";
import { MemberCard } from "../components/ui/MemberCard";
import { SectionHeading } from "../components/ui/SectionHeading";

export function MembersSection() {
  return (
    <section id="anggota" aria-labelledby="anggota-heading" className="section-y">
      <PageContainer>
        <SectionHeading
          id="anggota-heading"
          nomor="05"
          label="Anggota"
          lines={["LIMA ORANG", "ANGGOTA KELOMPOK"]}
          intro={`${MEMBERS.length} anggota Kelompok ${PROJECT.group}, tercatat dalam buku induk.`}
        />

        <div className="member-grid" data-reveal>
          {MEMBERS.map((member, index) => (
            <MemberCard key={member.nim} member={member} index={index} />
          ))}
          {/* Sel pengisi menjaga garis grid tetap utuh di baris terakhir. */}
          <div className="member-filler" aria-hidden="true" />
        </div>
      </PageContainer>
    </section>
  );
}
