import { ArrowRight, BookOpen, Brain, LineChart, ShieldCheck, Target, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { CurriculumExplorer } from "@/components/curriculum-explorer";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { curriculum } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "Curriculum — Four-Phase Financial Market Learning Journey",
  description:
    "Explore S.V. Academy's four-phase curriculum: technical analysis, futures & options, risk and life management, commodities and forex. Interactive modules and learning objectives.",
  alternates: { canonical: "/curriculum" },
};

export default function CurriculumPage() {
  return (
    <>
      <PageHero
        eyebrow="Curriculum"
        title={<>Our Structured <span className="text-gradient-green">Learning Journey</span></>}
        description="Four progressive phases connect chart reading, derivatives, risk management and global market concepts. Select a phase to explore its objectives and expandable modules."
      >
        <Link href="/contact?intent=enquire" className="btn-primary">
          Enquire About the Curriculum
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/courses" className="btn-outline">
          Browse Courses
        </Link>
      </PageHero>

      <Section>
        <SectionHeading
          eyebrow="Interactive Curriculum"
          title={<>Four Phases. <span className="text-gradient-green">One Connected Path.</span></>}
          description="The curriculum is a learning framework. Actual module sequencing and availability are confirmed by the academy for each program."
        />
        <div className="mt-12">
          <CurriculumExplorer />
        </div>
      </Section>

      <Section className="border-y border-line/20 bg-forest-900">
        <SectionHeading
          align="center"
          eyebrow="Learning Objectives"
          title={<>What the Curriculum <span className="text-gradient-green">Aims to Build</span></>}
        />
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: LineChart, title: "Chart Literacy", text: "Read price behaviour and market structure with a structured, context-first approach." },
            { icon: BookOpen, title: "Derivatives Literacy", text: "Understand futures, options and contract terminology without losing sight of leverage risk." },
            { icon: ShieldCheck, title: "Risk Discipline", text: "Apply risk-reward, exposure and emotional discipline concepts to every learning scenario." },
            { icon: Brain, title: "Independent Judgement", text: "Evaluate information, document reasoning and review decisions instead of following tips." },
          ].map((item) => (
            <StaggerItem key={item.title}>
              <div className="surface-card surface-card-hover h-full rounded-3xl p-7">
                <item.icon className="h-6 w-6 text-forest-300" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl text-heading">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Visual Learning Progression"
          title={<>From First Concept to <span className="text-gradient-green">Independent Thinking</span></>}
          description="Each phase builds on the previous one. Learners can revisit earlier phases as their understanding deepens."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {curriculum.map((phase, index) => (
            <Reveal key={phase.phase} delay={index * 0.07}>
              <div className="relative h-full rounded-3xl border border-line/35 bg-forest-800/35 p-6">
                <p className="font-numeric text-4xl font-medium text-forest-600">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 font-display text-lg text-heading">{phase.title}</h3>
                <p className="mt-3 text-xs leading-6 text-muted">{phase.modules.length} modules · {phase.modules.reduce((total, module) => total + module.topics.length, 0)} topic areas</p>
                <div className="mt-5 h-1 overflow-hidden rounded-full bg-forest-900">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-forest-500 to-forest-300"
                    style={{ width: `${25 + index * 25}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <div className="flex flex-wrap gap-6 rounded-3xl border border-line/30 bg-forest-800/30 p-7">
            <div className="flex items-center gap-3 text-sm text-secondary">
              <Users className="h-5 w-5 text-forest-300" aria-hidden="true" />
              Beginner-friendly starting points
            </div>
            <div className="flex items-center gap-3 text-sm text-secondary">
              <Target className="h-5 w-5 text-forest-300" aria-hidden="true" />
              Objective-led modules
            </div>
            <div className="flex items-center gap-3 text-sm text-secondary">
              <ShieldCheck className="h-5 w-5 text-forest-300" aria-hidden="true" />
              Risk awareness in every phase
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        title="Start at the Right Phase for Your Knowledge Level"
        description="Share your learning background and goals. The academy can help you understand the curriculum and confirm current program availability."
        primaryLabel="Request Guidance"
        primaryHref="/contact?intent=enquire"
        secondaryLabel="Explore Courses"
        secondaryHref="/courses"
      />
    </>
  );
}

export const dynamic = "force-dynamic";