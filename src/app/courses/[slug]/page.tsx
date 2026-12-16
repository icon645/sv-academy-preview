import { ArrowLeft, ArrowRight, CheckCircle2, Clock, IndianRupee, Info, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/course-card";
import { EnquiryForm } from "@/components/enquiry-form";
import { Icon } from "@/components/icon";
import { Accordion } from "@/components/ui/accordion";
import { Reveal, StaggerGroup } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { courses, getCourse } from "@/data/courses";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: `${course.title} Course in Nagpur`,
    description: `${course.title} at S.V. Academy, Nagpur. ${course.tagline} Explore objectives, detailed topics, learning methodology and FAQs.`,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const related = courses.filter((candidate) => candidate.slug !== course.slug).slice(0, 4);

  return (
    <>
      <section className="hero-radial relative overflow-hidden border-b border-line/30 pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="hex-pattern absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Link href="/courses" className="btn-ghost !text-sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Courses
            </Link>
            <div className="mt-8 flex items-start gap-5">
              <span className="hidden h-16 w-16 shrink-0 place-items-center rounded-2xl border border-line/45 bg-forest-800/70 text-forest-300 sm:grid">
                <Icon name={course.icon} className="h-7 w-7" />
              </span>
              <div>
                <p className="eyebrow">{course.phase} · Financial Market Education</p>
                <h1 className="mt-4 max-w-4xl font-display text-balance text-[clamp(2.3rem,5.4vw,4.2rem)] font-semibold leading-[1.08] text-heading">
                  {course.title}
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-secondary">{course.tagline}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/contact?course=${encodeURIComponent(course.title)}`} className="btn-primary">
                Enquire About This Course
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/curriculum" className="btn-outline">
                View Learning Journey
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Course Overview"
              title={<>What This Learning Area <span className="text-gradient-green">Covers</span></>}
            />
            <Reveal delay={0.08}>
              <div className="mt-6 space-y-5 text-[0.98rem] leading-8 text-secondary">
                {course.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-12 font-display text-2xl text-heading">Learning Objectives</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {course.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-3 rounded-2xl border border-line/30 bg-forest-800/35 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-300" aria-hidden="true" />
                    <span className="text-sm leading-6 text-secondary">{objective}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12}>
              <h2 className="mt-12 font-display text-2xl text-heading">Detailed Topics</h2>
              <ol className="mt-6 space-y-3">
                {course.topics.map((topic, index) => (
                  <li
                    key={topic}
                    className="group flex items-center gap-4 rounded-2xl border border-line/30 bg-forest-800/30 px-5 py-4 transition-colors hover:border-forest-300/50 hover:bg-forest-800/60"
                  >
                    <span className="font-numeric text-xs tracking-[0.18em] text-forest-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-secondary group-hover:text-heading">{topic}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal>
              <div className="surface-card rounded-3xl p-7">
                <h2 className="font-display text-xl text-heading">Who Can Consider This Course</h2>
                <ul className="mt-5 space-y-3">
                  {course.audience.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-secondary">
                      <Users className="mt-1 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="surface-card rounded-3xl p-7">
                <h2 className="font-display text-xl text-heading">Learning Methodology</h2>
                <ul className="mt-5 space-y-3">
                  {course.methodology.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-secondary">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-line/40 bg-forest-800/45 p-7">
                <Info className="h-5 w-5 text-forest-300" aria-hidden="true" />
                <h2 className="mt-4 font-display text-lg text-heading">Details Shared After Verification</h2>
                <div className="mt-4 space-y-3 text-sm text-secondary">
                  <p className="flex items-center gap-3">
                    <IndianRupee className="h-4 w-4 text-muted" aria-hidden="true" />
                    Fees: shared directly by the academy
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-muted" aria-hidden="true" />
                    Duration and batches: subject to confirmation
                  </p>
                  <p className="flex items-center gap-3">
                    <Users className="h-4 w-4 text-muted" aria-hidden="true" />
                    Online / offline: subject to current availability
                  </p>
                </div>
                <p className="mt-4 text-xs leading-6 text-muted">
                  Listing this learning area does not imply an active enrolment program. No
                  certification claim is made without verification.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="border-y border-line/20 bg-forest-900">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Course FAQs"
            title={<>{course.shortTitle} <span className="text-gradient-green">Questions Answered</span></>}
            description="If your question is not covered, include it in the enquiry form and the academy team can respond."
          />
          <Reveal delay={0.08}>
            <Accordion items={course.faqs} />
          </Reveal>
        </div>
      </Section>

      <Section id="enquire">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Enquiry"
              title={<>Ask About <span className="text-gradient-green">{course.shortTitle}</span></>}
              description="Share your details and preferred learning mode. Your enquiry is recorded for the academy team, and current course information is shared after verification."
            />
            <Reveal className="mt-8">
              <p className="rounded-2xl border border-line/30 bg-forest-800/35 p-5 text-xs leading-6 text-muted">
                Education only: S.V. Academy does not provide investment advice, stock tips,
                portfolio management or guaranteed returns.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <EnquiryForm defaultCourse={course.title} source={`course-${course.slug}`} />
          </Reveal>
        </div>
      </Section>

      <Section className="border-t border-line/20 bg-forest-850">
        <SectionHeading eyebrow="Continue Exploring" title="Related Learning Areas" />
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((relatedCourse, index) => (
            <CourseCard key={relatedCourse.slug} course={relatedCourse} index={index} />
          ))}
        </StaggerGroup>
      </Section>
    </>
  );
}

export const dynamic = "force-dynamic";