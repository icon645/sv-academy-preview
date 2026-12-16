import { ArrowRight, Compass, Eye, HeartHandshake, Lightbulb, Scale, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FounderPortrait } from "@/components/site-loader";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About S.V. Academy Nagpur — Our Mission, Vision & Values",
  description:
    "Learn about S.V. Academy, Nagpur — our story, mission, vision, core values and educational philosophy for responsible financial market education.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Lightbulb, title: "Knowledge", text: "Clear concepts and honest explanations form the base of every learning experience." },
  { icon: Scale, title: "Integrity", text: "No guaranteed-return claims, no fabricated success stories and no hidden agenda behind education." },
  { icon: Target, title: "Discipline", text: "Process, patience and review are treated as essential skills alongside market concepts." },
  { icon: HeartHandshake, title: "Responsibility", text: "Risk awareness and responsible participation come before strategy or speculation." },
  { icon: Compass, title: "Practical Learning", text: "Examples, illustrations and exercises help learners connect theory with market structure." },
  { icon: Eye, title: "Continuous Improvement", text: "Learners are encouraged to review, question and refine their understanding over time." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About S.V. Academy"
        title={<>A Learning Institute Built on <span className="text-gradient-green">Clarity and Discipline</span></>}
        description="S.V. Academy is a financial market education and professional learning institute based in Nagpur, dedicated to structured, practical and responsible learning."
      >
        <Link href="/courses" className="btn-primary">
          Explore Courses
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/founder" className="btn-outline">
          Meet the Founder
        </Link>
      </PageHero>

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="About the Academy"
              title={<>Where Market Knowledge Meets <span className="text-gradient-green">Practical Learning</span></>}
            />
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-[0.98rem] leading-8 text-secondary">
                <p>
                  S.V. Academy is a financial market education and professional learning institute
                  based in Nagpur, focused on helping individuals understand financial markets
                  through structured education and practical learning.
                </p>
                <p>
                  The academy emphasises market knowledge, analytical thinking, risk awareness,
                  discipline and independent decision-making. Its learning approach aims to help
                  beginners develop a strong foundation while supporting learners who want to
                  deepen their understanding of financial markets.
                </p>
                <p>
                  Alongside financial market education, the academy's broader skill-development
                  areas include information technology, management, soft skills and vocational
                  training. These programs are presented separately and published only when
                  current availability is confirmed.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="surface-card rounded-[2rem] p-7 sm:p-9">
              <p className="eyebrow">Our Story</p>
              <h2 className="mt-4 font-display text-2xl leading-snug text-heading">
                Founded to make financial education more structured, practical and accessible.
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-7 text-secondary">
                <p>
                  S.V. Academy was founded by CA Dheeraj Rawlani with a simple observation: many
                  learners encounter market opinions before they encounter market education.
                </p>
                <p>
                  The academy's answer is a sequenced, concept-first learning environment where
                  risk awareness is part of the foundation. The focus is on helping learners ask
                  better questions, understand uncertainty and build independent judgement.
                </p>
              </div>
              <div className="gold-free-rule my-7" />
              <p className="font-display text-lg text-heading">Nagpur, Maharashtra, India</p>
              <p className="mt-1 text-xs text-muted">Financial market education and professional skill development</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-line/20 bg-forest-900">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card h-full rounded-[2rem] p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line/45 bg-forest-800 text-forest-300">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="eyebrow mt-7">Our Mission</p>
              <p className="mt-4 font-display text-[1.55rem] leading-snug text-heading">
                “To empower individuals with practical, structured, and responsible financial market
                education, enabling them to understand markets, manage risk, and make informed
                trading and investment decisions with confidence.”
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="surface-card h-full rounded-[2rem] p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line/45 bg-forest-800 text-forest-300">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="eyebrow mt-7">Our Vision</p>
              <p className="mt-4 font-display text-[1.55rem] leading-snug text-heading">
                “To become one of India's most trusted and respected financial market education
                institutes, creating a community of knowledgeable, disciplined, and independent
                market participants.”
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading
          align="center"
          eyebrow="Core Values"
          title={<>The Principles Behind <span className="text-gradient-green">Every Session</span></>}
          description="Six values shape how S.V. Academy teaches, communicates and represents financial education."
        />
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <StaggerItem key={value.title}>
              <div className="surface-card surface-card-hover h-full rounded-3xl p-7">
                <value.icon className="h-6 w-6 text-forest-300" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl text-heading">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{value.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section className="border-y border-line/20 bg-forest-850">
        <SectionHeading
          eyebrow="Educational Philosophy"
          title={<>Understanding First. <span className="text-gradient-green">Always.</span></>}
          description="The academy's philosophy is simple: learners should understand the reasoning behind a concept, its limitations and its risks before considering any application."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Learning Methodology",
              text: "Concept-first sessions, guided illustrations, structured notes, review exercises and doubt-solving discussions. Learners progress from terminology to analysis to risk-aware decision frameworks.",
            },
            {
              title: "Our Approach to Financial Education",
              text: "Education is separated from recommendations. Examples are illustrative, uncertainty is stated openly, and no strategy is presented as guaranteed or universally suitable.",
            },
            {
              title: "Why Responsible Market Education Matters",
              text: "Without risk awareness, market participation can become speculation driven by noise. Responsible education helps learners protect themselves from unrealistic claims and impulsive decisions.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.07}>
              <div className="surface-card surface-card-hover h-full rounded-3xl p-7">
                <p className="font-numeric text-xs tracking-[0.2em] text-forest-300">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-display text-xl text-heading">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <div className="grid items-center gap-10 rounded-[2rem] border border-line/35 bg-forest-900/55 p-8 lg:grid-cols-[0.75fr_1.25fr] lg:p-12">
            <FounderPortrait compact className="mx-auto w-full max-w-xs" />
            <div>
              <p className="eyebrow">Founder Leadership</p>
              <h2 className="mt-4 font-display text-3xl text-heading">CA Dheeraj Rawlani</h2>
              <p className="mt-2 text-sm text-sage">Founder – S.V. Academy</p>
              <p className="mt-5 text-sm leading-8 text-secondary">
                The academy's direction is anchored in the founder's vision of structured,
                practical and accessible financial education. Discover the philosophy and message
                behind that vision on the dedicated founder page.
              </p>
              <Link href="/founder" className="btn-outline mt-7">
                Discover Our Founder
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        title="Learn With Clarity. Grow With Discipline."
        description="Explore the academy's structured approach to financial market education and professional skill development."
        primaryLabel="Explore Courses"
        secondaryLabel="Contact Our Team"
      />
    </>
  );
}

export const dynamic = "force-dynamic";