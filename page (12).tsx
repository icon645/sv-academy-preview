import { ArrowRight, Brain, BookOpen, Compass, GraduationCap, LineChart, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { CtaBand } from "@/components/cta-band";
import { FounderPortrait } from "@/components/site-loader";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { HomeHero, MarketTicker } from "@/components/home/hero";
import { CurriculumTimeline, LearningApproach } from "@/components/home/timelines";
import { Icon } from "@/components/icon";
import { Accordion } from "@/components/ui/accordion";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { courses } from "@/data/courses";
import { homeFaqs } from "@/data/curriculum";
import { galleryItems } from "@/data/gallery";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "S.V. Academy Nagpur | Financial Market Education & Stock Market Training",
  description:
    "S.V. Academy, Nagpur — structured financial market education in stock markets, technical analysis, futures & options, risk management, commodities, forex and more. Founded by CA Dheeraj Rawlani.",
  alternates: { canonical: "/" },
};

const whyChoose = [
  {
    icon: BookOpen,
    title: "Structured Education",
    text: "A sequenced learning journey that connects fundamentals, analysis, derivatives and risk awareness instead of isolated tips.",
  },
  {
    icon: LineChart,
    title: "Practical Market Understanding",
    text: "Concepts are illustrated with chart walkthroughs and market-structure examples designed to build real comprehension.",
  },
  {
    icon: GraduationCap,
    title: "Beginner-Friendly Learning",
    text: "No prior market knowledge is assumed. Learners are guided from terminology to structured analysis at a sustainable pace.",
  },
  {
    icon: Brain,
    title: "Analytical Thinking",
    text: "Learners practise organising information, documenting research and reviewing decisions instead of memorising shortcuts.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Awareness",
    text: "Risk management and capital preservation concepts are embedded in every phase, not treated as an afterthought.",
  },
  {
    icon: Compass,
    title: "Independent Decision-Making",
    text: "The goal is informed, disciplined and independent thinking — never dependence on tips, signals or guaranteed claims.",
  },
];

const tones: Record<string, string> = {
  emerald: "from-forest-600/80 via-forest-700 to-forest-900",
  sage: "from-forest-500/60 via-forest-700 to-forest-850",
  deep: "from-forest-800 via-forest-700 to-forest-950",
  moss: "from-forest-400/45 via-forest-700 to-forest-850",
};

export default function HomePage() {
  const organisationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    description: site.description,
    url: site.url,
    founder: { "@type": "Person", name: site.founder },
    areaServed: { "@type": "City", name: "Nagpur" },
    knowsAbout: [
      "Stock Market Education",
      "Technical Analysis",
      "Equity Research",
      "Futures and Options",
      "Risk Management",
      "Commodity Markets",
      "Forex Education",
      "Cryptocurrency Education",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }}
      />
      <HomeHero />
      <MarketTicker />

      {/* Section 2 — Introduction */}
      <Section id="introduction" className="section-glow">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Welcome to S.V. Academy"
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
                  discipline, and independent decision-making.
                </p>
                <p>
                  Its learning approach aims to help beginners develop a strong foundation while
                  supporting learners who want to deepen their understanding of financial markets.
                </p>
              </div>
              <Link href="/about" className="btn-outline mt-8">
                Discover Our Academy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="relative">
              <div className="surface-card rounded-[2rem] p-7 sm:p-9">
                <p className="font-display text-2xl leading-snug text-heading">
                  “Education should build judgement, not dependence.”
                </p>
                <div className="gold-free-rule my-7" />
                <div className="grid grid-cols-2 gap-5">
                  {[
                    { label: "Knowledge", value: "Concept-first" },
                    { label: "Practice", value: "Illustration-led" },
                    { label: "Discipline", value: "Process-driven" },
                    { label: "Responsibility", value: "Risk-aware" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border border-line/30 bg-forest-900/60 p-4">
                      <p className="font-numeric text-[0.58rem] tracking-[0.2em] text-muted">
                        {item.label.toUpperCase()}
                      </p>
                      <p className="mt-2 font-display text-base text-heading">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="float-slow absolute -bottom-6 -right-4 rounded-2xl border border-line/45 bg-forest-700/90 px-5 py-4 shadow-2xl backdrop-blur">
                <p className="font-numeric text-[0.58rem] tracking-[0.2em] text-sage">FOUNDED BY</p>
                <p className="mt-1 font-display text-sm text-heading">CA Dheeraj Rawlani</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Section 3 — Educational Domains */}
      <Section className="border-y border-line/20 bg-forest-850">
        <SectionHeading
          eyebrow="Educational Domains"
          title={<>Explore the World of <span className="text-gradient-green">Financial Markets</span></>}
          description="Eight interconnected learning areas covering market foundations, analysis, derivatives and global asset classes. Each area is educational and availability is confirmed on enquiry."
        />
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course, index) => (
            <CourseCard key={course.slug} course={course} index={index} />
          ))}
        </StaggerGroup>
      </Section>

      {/* Section 4 — Founder */}
      <Section className="section-glow">
        <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <Reveal>
            <FounderPortrait className="mx-auto w-full max-w-md" />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Founder Introduction"
              title={<>The Vision Behind <span className="text-gradient-green">S.V. Academy</span></>}
            />
            <Reveal delay={0.1}>
              <div className="mt-6 border-l-2 border-forest-400 pl-6">
                <p className="font-display text-2xl text-heading">CA DHEERAJ RAWLANI</p>
                <p className="mt-1.5 text-sm tracking-wide text-sage">Founder – S.V. Academy</p>
              </div>
              <div className="mt-6 space-y-5 text-[0.98rem] leading-8 text-secondary">
                <p>
                  Driven by a vision to make financial market education more structured, practical,
                  and accessible, CA Dheeraj Rawlani founded S.V. Academy with an emphasis on
                  knowledge, analytical thinking, risk awareness, and disciplined learning.
                </p>
                <p>
                  His vision is to encourage learners to develop an informed understanding of
                  financial markets and approach market participation responsibly.
                </p>
                <p>
                  His mentorship approach centres on concept clarity, patient guidance and the
                  belief that learners should understand the reasoning behind every concept before
                  applying it.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/founder" className="btn-primary">
                  Discover Our Founder
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/about" className="btn-ghost">
                  Our educational philosophy
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Section 5 — Learning Approach */}
      <Section className="border-y border-line/20 bg-forest-900">
        <LearningApproach />
      </Section>

      {/* Section 6 — Curriculum */}
      <Section>
        <SectionHeading
          align="center"
          eyebrow="Course Curriculum"
          title={<>Our Structured <span className="text-gradient-green">Learning Journey</span></>}
          description="Four progressive phases take learners from chart reading to global market concepts. Each phase builds on the previous one and reinforces risk awareness."
        />
        <div className="mt-16">
          <CurriculumTimeline />
        </div>
        <Reveal className="mt-12 text-center">
          <Link href="/curriculum" className="btn-outline">
            View Detailed Curriculum
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      {/* Section 7 — Why Choose */}
      <Section className="border-y border-line/20 bg-forest-850">
        <SectionHeading
          align="center"
          eyebrow="Why S.V. Academy"
          title={<>Why Choose <span className="text-gradient-green">S.V. Academy?</span></>}
          description="A learning environment designed around clarity, discipline and responsible financial education."
        />
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, index) => (
            <StaggerItem key={item.title}>
              <div className="surface-card surface-card-hover h-full rounded-3xl p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line/40 bg-forest-800 text-forest-300">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-numeric text-xs tracking-[0.2em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl text-heading">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Section 8 — Gallery Preview */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Academy Gallery"
            title={<>Inside the <span className="text-gradient-green">Learning Environment</span></>}
            description="Authentic academy photographs will be published here as they are supplied and verified. The frames below are intentional placeholders, not stock representations."
          />
          <Reveal>
            <Link href="/gallery" className="btn-outline">
              View Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {galleryItems.slice(0, 8).map((item, index) => (
            <Reveal key={item.id} delay={(index % 4) * 0.06}>
              <Link
                href="/gallery"
                className={`group relative block overflow-hidden rounded-2xl border border-line/35 bg-gradient-to-br ${tones[item.tone]} ${
                  index === 0 || index === 5 ? "aspect-[4/5] md:row-span-2 md:aspect-auto md:h-full" : "aspect-square"
                }`}
              >
                <div className="hex-pattern absolute inset-0 opacity-70 transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-numeric text-[0.55rem] tracking-[0.2em] text-forest-300">
                    {item.category.toUpperCase()}
                  </p>
                  <p className="mt-1 font-display text-sm text-heading">{item.title}</p>
                  <p className="mt-1 text-[0.62rem] text-muted">Photo placeholder</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Section 9 — Testimonials */}
      <Section className="border-y border-line/20 bg-forest-900">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Student Testimonials"
            title={<>Learner Voices, <span className="text-gradient-green">Published Honestly</span></>}
            description="We believe trust is earned through transparency. Only genuine testimonials supplied or verified by the academy will be displayed — never generated reviews or ratings."
          />
          <Reveal delay={0.1}>
            <TestimonialCarousel />
          </Reveal>
        </div>
      </Section>

      {/* Section 10 — FAQ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title={<>Answers Before You <span className="text-gradient-green">Begin Learning</span></>}
              description="Clear answers about the academy, courses, learning formats and enquiries."
            />
            <Reveal className="mt-8">
              <Link href="/faq" className="btn-ghost">
                View all FAQs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Accordion items={homeFaqs} />
          </Reveal>
        </div>
      </Section>

      {/* Section 11 — Final CTA */}
      <CtaBand />
    </>
  );
}

export const dynamic = "force-dynamic";