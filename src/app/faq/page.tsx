import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Accordion } from "@/components/ui/accordion";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { generalFaqs } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "FAQ — S.V. Academy Nagpur",
  description:
    "Frequently asked questions about S.V. Academy, Nagpur: courses, founder, location, learning modes, fees, certification, risk and enquiries.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHero
        eyebrow="Help Centre"
        title={<>Frequently Asked <span className="text-gradient-green">Questions</span></>}
        description="Clear answers about the academy, its founder, educational areas, learning formats, fees, certification and responsible market education."
      >
        <Link href="/contact" className="btn-primary">
          Ask Your Question
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Everything You Need to Know"
              title={<>Answers Before You <span className="text-gradient-green">Enquire</span></>}
              description="If something is not covered here, send your question through the enquiry form and the academy team can respond."
            />
            <Reveal className="mt-8">
              <div className="rounded-2xl border border-line/30 bg-forest-800/35 p-6">
                <p className="font-display text-lg text-heading">Looking for course-specific answers?</p>
                <p className="mt-2 text-sm leading-7 text-secondary">
                  Each course page includes its own FAQs about suitability, content and availability.
                </p>
                <Link href="/courses" className="btn-ghost mt-4 !text-sm">
                  Browse course pages
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <Accordion items={generalFaqs} />
          </Reveal>
        </div>
      </Section>
      <CtaBand
        title="Still Have a Question?"
        description="Send your enquiry and let the academy team provide accurate, current information about programs and availability."
        primaryLabel="Contact Our Team"
        primaryHref="/contact"
        secondaryLabel="Explore Courses"
        secondaryHref="/courses"
      />
    </>
  );
}

export const dynamic = "force-dynamic";