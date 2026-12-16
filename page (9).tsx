import { ArrowRight, BookOpen, FileCheck2, Quote, ShieldCheck, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FounderPortrait } from "@/components/site-loader";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { founder } from "@/data/founder";

export const metadata: Metadata = {
  title: "CA Dheeraj Rawlani — Founder of S.V. Academy Nagpur",
  description:
    "Meet CA Dheeraj Rawlani, Founder of S.V. Academy, Nagpur. Discover his vision for structured, practical and responsible financial market education.",
  alternates: { canonical: "/founder" },
};

const editableSections = [
  {
    key: "biography",
    title: "Verified Biography",
    note: "A detailed biography will be published here after it is supplied and approved by the founder.",
  },
  {
    key: "qualifications",
    title: "Qualifications & Credentials",
    note: "Only the CA designation supplied in the project brief is displayed. Additional qualifications will be added after verification.",
  },
  {
    key: "journey",
    title: "Professional Journey",
    note: "Career history and milestones will be published here only after verification. No experience or roles are invented.",
  },
  {
    key: "achievements",
    title: "Achievements & Recognition",
    note: "Awards or achievements will be displayed only when authentic documentation is provided by the academy.",
  },
] as const;

export default function FounderPage() {
  return (
    <>
      <PageHero
        eyebrow="Founder · S.V. Academy"
        title={<>Meet the Visionary Behind <span className="text-gradient-green">S.V. Academy</span></>}
        description="CA Dheeraj Rawlani founded S.V. Academy with a focus on structured financial market education, analytical thinking, risk awareness and disciplined learning."
      >
        <Link href="/contact?intent=enquire" className="btn-primary">
          Enquire About Learning
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/about" className="btn-outline">
          About the Academy
        </Link>
      </PageHero>

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <FounderPortrait className="w-full" />
              <div className="mt-6 rounded-2xl border border-line/35 bg-forest-800/45 p-6">
                <p className="font-display text-2xl text-heading">{founder.displayName}</p>
                <p className="mt-2 text-sm text-sage">{founder.designation}</p>
                <div className="gold-free-rule my-5" />
                <p className="text-xs leading-6 text-muted">
                  This profile intentionally publishes only verified information. Biography,
                  qualifications and milestones will be added after confirmation.
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Founder Introduction"
              title={<>Education Rooted in <span className="text-gradient-green">Knowledge and Responsibility</span></>}
            />
            <Reveal delay={0.08}>
              <div className="mt-6 space-y-5 text-[0.98rem] leading-8 text-secondary">
                {founder.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  The founder's role is presented through the academy's educational direction:
                  helping learners move from curiosity to structured understanding, from
                  assumptions to analysis, and from impulsive reactions to disciplined review.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-10 rounded-[2rem] border border-line/40 bg-gradient-to-br from-forest-800/80 to-forest-900/80 p-7 sm:p-9">
                <Quote className="h-8 w-8 text-forest-300" aria-hidden="true" />
                <p className="mt-5 font-display text-[1.5rem] leading-snug text-heading">
                  “The aim is not to make learners dependent on market opinions. It is to help them
                  build the understanding and discipline to evaluate information for themselves.”
                </p>
                <p className="mt-5 text-xs leading-6 text-muted">
                  Paraphrased representation of the academy's stated educational vision, not a
                  verbatim media quotation.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <h2 className="mt-12 font-display text-2xl text-heading">Vision Behind S.V. Academy</h2>
              <div className="mt-4 space-y-5 text-[0.98rem] leading-8 text-secondary">
                <p>
                  Driven by a vision to make financial market education more structured, practical,
                  and accessible, CA Dheeraj Rawlani founded S.V. Academy with an emphasis on
                  knowledge, analytical thinking, risk awareness, and disciplined learning.
                </p>
                <p>
                  His vision is to encourage learners to develop an informed understanding of
                  financial markets and approach market participation responsibly. The long-term
                  goal is a community of knowledgeable, disciplined and independent market
                  participants.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="border-y border-line/20 bg-forest-850">
        <SectionHeading
          align="center"
          eyebrow="Educational Philosophy"
          title={<>Three Principles. <span className="text-gradient-green">One Learning Standard.</span></>}
          description="The founder's educational approach prioritises understanding, process and responsibility over speculation."
        />
        <StaggerGroup className="mt-12 grid gap-5 lg:grid-cols-3">
          {founder.philosophy.map((item, index) => (
            <StaggerItem key={item.title}>
              <div className="surface-card surface-card-hover h-full rounded-3xl p-8">
                <p className="font-numeric text-xs tracking-[0.22em] text-forest-300">
                  PRINCIPLE 0{index + 1}
                </p>
                <h3 className="mt-4 font-display text-xl text-heading">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card h-full rounded-[2rem] p-8 sm:p-10">
              <BookOpen className="h-7 w-7 text-forest-300" aria-hidden="true" />
              <h2 className="mt-6 font-display text-2xl text-heading">Approach to Market Education</h2>
              <ul className="mt-6 space-y-4">
                {[
                  "Start with market structure and terminology before analysis or derivatives.",
                  "Use chart and market examples for illustration, never as buy or sell calls.",
                  "Explain both the usefulness and the limitations of every analytical tool.",
                  "Encourage notes, journaling and review so learners can evaluate their own progress.",
                  "Keep education separate from personalised advice and return expectations.",
                ].map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-7 text-secondary">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-300" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="surface-card h-full rounded-[2rem] p-8 sm:p-10">
              <ShieldCheck className="h-7 w-7 text-forest-300" aria-hidden="true" />
              <h2 className="mt-6 font-display text-2xl text-heading">Focus on Risk Management</h2>
              <div className="mt-5 space-y-4 text-sm leading-7 text-secondary">
                <p>
                  Risk management is not presented as a single technique. It is treated as a way of
                  thinking: understand exposure, respect uncertainty, preserve the ability to keep
                  learning and avoid decisions driven by emotion.
                </p>
                <p>
                  Learners explore risk-reward concepts, position sizing principles, capital
                  preservation, trading psychology and emotional discipline. No method is described
                  as eliminating risk, and no market outcome is guaranteed.
                </p>
              </div>
              <div className="mt-7 rounded-2xl border border-line/30 bg-forest-900/60 p-5">
                <p className="font-display text-lg text-heading">Capital preservation before profit ambition.</p>
                <p className="mt-2 text-xs leading-6 text-muted">
                  An educational principle, not a promise of financial protection.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-line/20 bg-forest-900">
        <SectionHeading
          eyebrow="Message to Students"
          title={<>A Note From the <span className="text-gradient-green">Founder</span></>}
        />
        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-8 rounded-[2rem] border border-line/35 bg-forest-800/40 p-8 sm:p-12 lg:grid-cols-[auto_1fr]">
            <Quote className="h-12 w-12 text-forest-300/60" aria-hidden="true" />
            <div>
              {founder.message.map((paragraph) => (
                <p key={paragraph} className="mb-5 font-display text-[1.3rem] leading-relaxed text-heading last:mb-0">
                  {paragraph}
                </p>
              ))}
              <p className="mt-7 font-numeric text-xs tracking-[0.2em] text-sage">
                — CA DHEERAJ RAWLANI, FOUNDER
              </p>
              <p className="mt-2 text-[0.68rem] leading-5 text-muted">
                Message drafted from the academy's supplied educational vision for review and
                approval by the founder.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Editable Profile Sections"
          title={<>Verified Details, <span className="text-gradient-green">Published Transparently</span></>}
          description="These sections are structured for updates and remain clearly marked until the academy supplies verified information."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {editableSections.map((section) => {
            const verified = founder.verified[section.key];
            return (
              <Reveal key={section.key}>
                <div className="surface-card h-full rounded-3xl p-7">
                  <div className="flex items-start justify-between gap-4">
                    <FileCheck2 className="h-6 w-6 text-forest-300" aria-hidden="true" />
                    <span
                      className={`rounded-full border px-3 py-1 font-numeric text-[0.58rem] tracking-[0.16em] ${
                        verified
                          ? "border-forest-300/60 bg-forest-500/25 text-sage"
                          : "border-line/40 bg-forest-900 text-muted"
                      }`}
                    >
                      {verified ? "VERIFIED" : "AWAITING VERIFICATION"}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl text-heading">{section.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-secondary">{section.note}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-8">
          <div className="flex items-start gap-3 rounded-2xl border border-line/30 bg-forest-800/35 p-5 text-xs leading-6 text-muted">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
            <p>
              S.V. Academy does not claim unverified qualifications, experience, awards or SEBI
              registration. If any such information is added later, it will be based on documents
              confirmed by the academy.
            </p>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        title="Learn With a Clear Educational Direction"
        description="Connect with S.V. Academy to understand the learning approach and confirm currently available programs."
        primaryLabel="Explore Courses"
        secondaryLabel="Enquire Now"
      />
    </>
  );
}

export const dynamic = "force-dynamic";