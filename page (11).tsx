import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { additionalPrograms } from "@/data/courses";

export const metadata: Metadata = {
  title: "Learning Programs — IT, Management, Soft Skills & Vocational Training",
  description:
    "Explore professional development learning programs at S.V. Academy, Nagpur: information technology, management, soft skills and vocational training. Availability confirmed on enquiry.",
  alternates: { canonical: "/learning-programs" },
};

export default function LearningProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Professional Development"
        title={<>Learning Beyond <span className="text-gradient-green">Financial Markets</span></>}
        description="S.V. Academy's broader skill-development areas span information technology, management, soft skills and vocational training — presented separately from financial market education."
      >
        <Link href="/contact?intent=enquire" className="btn-primary">
          Enquire About Programs
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/courses" className="btn-outline">
          Financial Market Courses
        </Link>
      </PageHero>

      <Section>
        <Reveal>
          <div className="flex items-start gap-4 rounded-2xl border border-line/40 bg-forest-800/45 p-5 sm:p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-forest-300" aria-hidden="true" />
            <p className="text-sm leading-7 text-secondary">
              Program availability is confirmed individually. Only currently verified programs are
              presented for enrolment. Use the enquiry links to ask whether a specific program is
              active and to receive its current structure, schedule and fees.
            </p>
          </div>
        </Reveal>

        <SectionHeading
          className="mt-16"
          eyebrow="Program Categories"
          title={<>Professional Skills for <span className="text-gradient-green">Real-World Growth</span></>}
          description="Each category below represents a learning area. Specific modules are published only after verification by the academy."
        />

        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2">
          {additionalPrograms.map((program, index) => (
            <StaggerItem key={program.slug}>
              <div className="surface-card surface-card-hover flex h-full flex-col rounded-[2rem] p-8">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line/45 bg-forest-800 text-forest-300">
                    <Icon name={program.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-numeric text-xs tracking-[0.2em] text-muted">
                    0{index + 1}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-2xl text-heading">{program.title}</h2>
                <p className="mt-4 text-sm leading-7 text-secondary">{program.description}</p>
                <div className="mt-6">
                  <p className="font-numeric text-[0.6rem] tracking-[0.22em] text-muted">
                    POSSIBLE LEARNING AREAS
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {program.areas.map((area) => (
                      <li key={area} className="flex items-center gap-2.5 text-sm text-secondary">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line/25 pt-6">
                  <span className="rounded-full border border-line/40 bg-forest-900 px-3 py-1.5 text-[0.62rem] tracking-[0.14em] text-muted">
                    AVAILABILITY ON ENQUIRY
                  </span>
                  <Link
                    href={`/contact?course=${encodeURIComponent(program.title)}`}
                    className="btn-ghost !text-sm"
                  >
                    Enquire now
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section className="border-y border-line/20 bg-forest-900">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="How Enquiries Work"
            title={<>Confirm the Program. <span className="text-gradient-green">Then Plan Your Learning.</span></>}
          />
          <Reveal delay={0.08}>
            <ol className="space-y-4">
              {[
                "Select a program category and submit an enquiry with your preferred learning mode.",
                "The academy confirms whether the program is currently available and shares its verified structure.",
                "Fees, duration, schedule and certification details are communicated directly before enrolment.",
              ].map((step, index) => (
                <li key={step} className="flex gap-4 rounded-2xl border border-line/30 bg-forest-800/35 p-5">
                  <span className="font-numeric text-sm text-forest-300">0{index + 1}</span>
                  <span className="text-sm leading-7 text-secondary">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title="Build Practical Skills With a Clear Learning Plan"
        description="Ask about currently available professional development programs at S.V. Academy, Nagpur."
        primaryLabel="Enquire About a Program"
        primaryHref="/contact?intent=enquire"
        secondaryLabel="View Financial Courses"
        secondaryHref="/courses"
      />
    </>
  );
}

export const dynamic = "force-dynamic";