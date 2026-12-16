import { ArrowRight, BadgeCheck, MessageSquareQuote, ShieldCheck, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Student Testimonials — Verified Learner Experiences",
  description:
    "S.V. Academy publishes only genuine, verified student testimonials. Learn about our verification policy and how authentic learner experiences are shared.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Student Testimonials"
        title={<>Real Learners. <span className="text-gradient-green">Honest Experiences.</span></>}
        description="S.V. Academy does not fabricate student names, ratings, review counts, trading profits or success stories. Verified learner testimonials will be published here as they are supplied and approved."
      >
        <Link href="/contact?intent=testimonial" className="btn-primary">
          Share Your Experience
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/courses" className="btn-outline">
          Explore Courses
        </Link>
      </PageHero>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <TestimonialCarousel showCta={false} />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our Verification Policy"
              title={<>Why This Page Looks <span className="text-gradient-green">Different</span></>}
              description="A premium education brand should not need invented social proof. Until authentic feedback is verified, we show our policy instead of placeholder reviews."
            />
            <Reveal delay={0.08}>
              <p className="mt-6 text-sm leading-8 text-secondary">
                Once the academy supplies genuine testimonials, this carousel is ready to display
                real learner names, courses and experiences with permission. No rating aggregate or
                success statistic will be added unless it can be substantiated.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="border-y border-line/20 bg-forest-900">
        <SectionHeading
          align="center"
          eyebrow="How Testimonials Are Handled"
          title={<>From Learner Feedback to <span className="text-gradient-green">Published Story</span></>}
        />
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MessageSquareQuote, title: "Feedback Collected", text: "The learner shares their educational experience directly with the academy." },
            { icon: UserCheck, title: "Identity Confirmed", text: "The academy verifies the learner and the program they attended." },
            { icon: ShieldCheck, title: "Permission Obtained", text: "Publication is approved by the learner, including name and course attribution." },
            { icon: BadgeCheck, title: "Published Honestly", text: "The testimonial appears without exaggerated claims, profit promises or edited meaning." },
          ].map((item, index) => (
            <StaggerItem key={item.title}>
              <div className="surface-card surface-card-hover h-full rounded-3xl p-7">
                <p className="font-numeric text-xs tracking-[0.2em] text-forest-300">0{index + 1}</p>
                <item.icon className="mt-5 h-6 w-6 text-forest-300" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl text-heading">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <CtaBand
        title="Are You a Current or Former Learner?"
        description="Share your genuine learning experience with the academy. Your feedback will be reviewed for verification before any publication."
        primaryLabel="Share Your Experience"
        primaryHref="/contact?intent=testimonial"
        secondaryLabel="Explore Courses"
        secondaryHref="/courses"
      />
    </>
  );
}

export const dynamic = "force-dynamic";