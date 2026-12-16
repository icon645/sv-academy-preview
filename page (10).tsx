import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Gallery — S.V. Academy Nagpur",
  description:
    "Explore the S.V. Academy gallery: academy, founder, classrooms, training sessions, workshops and events. Authentic photographs are published after verification.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Academy Gallery"
        title={<>Moments From the <span className="text-gradient-green">Learning Journey</span></>}
        description="A visual archive of the academy, classrooms, training sessions, workshops and events. Browse by category and open any frame in the lightbox."
      />
      <Section>
        <Reveal>
          <div className="mb-10 rounded-2xl border border-line/40 bg-forest-800/45 p-5 text-sm leading-7 text-secondary">
            <span className="font-semibold text-heading">Authenticity note:</span> No stock images
            are presented as academy photographs. Each frame is a labelled placeholder until
            genuine photographs are supplied and approved by S.V. Academy.
          </div>
        </Reveal>
        <SectionHeading
          eyebrow="Browse the Gallery"
          title={<>Academy, Classrooms <span className="text-gradient-green">& Events</span></>}
        />
        <div className="mt-10">
          <GalleryGrid />
        </div>
      </Section>
      <CtaBand
        title="Experience the Learning Environment"
        description="Enquire about current programs and confirm a visit to the academy before travelling."
        primaryLabel="Enquire Now"
        primaryHref="/contact?intent=enquire"
        secondaryLabel="Explore Courses"
        secondaryHref="/courses"
      />
    </>
  );
}

export const dynamic = "force-dynamic";