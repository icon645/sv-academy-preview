import { ArrowRight, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { additionalPrograms, courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Courses — Stock Market, Technical Analysis, F&O, Forex & More",
  description:
    "Explore S.V. Academy's financial market education areas: stock market fundamentals, technical analysis, equity research, futures & options, risk management, commodities, forex and cryptocurrency education in Nagpur.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses & Educational Areas"
        title={<>Structured Learning Across <span className="text-gradient-green">Financial Markets</span></>}
        description="Explore eight interconnected financial market learning areas. Each course page explains the educational scope, learning objectives and topics so you can make an informed enquiry."
      >
        <Link href="/contact?intent=enquire" className="btn-primary">
          Enquire About a Course
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/curriculum" className="btn-outline">
          View Curriculum
        </Link>
      </PageHero>

      <Section>
        <Reveal>
          <div className="mb-12 flex items-start gap-4 rounded-2xl border border-line/40 bg-forest-800/45 p-5 sm:p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-forest-300" aria-hidden="true" />
            <p className="text-sm leading-7 text-secondary">
              <span className="font-semibold text-heading">Please note:</span> These pages describe
              educational areas, not guaranteed active enrolment programs. Fees, duration, batch
              schedules, certifications and current availability are intentionally unpublished until
              verified. Confirm details with the academy before making plans.
            </p>
          </div>
        </Reveal>
        <SectionHeading
          eyebrow="Financial Market Education"
          title={<>Choose Your <span className="text-gradient-green">Learning Area</span></>}
          description="From foundational market literacy to derivatives, research and global asset classes."
        />
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course, index) => (
            <CourseCard key={course.slug} course={course} index={index} />
          ))}
        </StaggerGroup>
      </Section>

      <Section className="border-y border-line/20 bg-forest-900">
        <SectionHeading
          eyebrow="Professional Development"
          title={<>Additional <span className="text-gradient-green">Learning Programs</span></>}
          description="IT, management, soft skills and vocational training are presented separately from financial market education. Availability is subject to verification."
        />
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {additionalPrograms.map((program) => (
            <StaggerItem key={program.slug}>
              <div className="surface-card surface-card-hover flex h-full flex-col rounded-3xl p-7">
                <Icon name={program.icon} className="h-6 w-6 text-forest-300" />
                <h3 className="mt-5 font-display text-xl text-heading">{program.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-secondary">{program.description}</p>
                <Link
                  href={`/contact?course=${encodeURIComponent(program.title)}`}
                  className="btn-ghost mt-6 !text-sm"
                >
                  Enquire about availability
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>n            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal className="mt-10 text-center">
          <Link href="/learning-programs" className="btn-outline">
            Explore Learning Programs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      <CtaBand
        title="Not Sure Where to Begin?"
        description="Tell us your current knowledge level and learning goals. The academy can help you identify an appropriate educational starting point."
        primaryLabel="Ask for Guidance"
        primaryHref="/contact?intent=enquire"
        secondaryLabel="View Curriculum"
        secondaryHref="/curriculum"
      />
    </>
  );
}

export const dynamic = "force-dynamic";