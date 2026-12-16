import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BlogExplorer } from "@/components/blog-explorer";
import { CtaBand } from "@/components/cta-band";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Blog & Market Insights — Financial Education Articles",
  description:
    "Educational articles from S.V. Academy on stock market basics, technical analysis, futures & options, risk management, forex, commodities, cryptocurrency and trading psychology.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Market Insights"
        title={<>Learn to Read Markets <span className="text-gradient-green">With Clarity</span></>}
        description="Informative, risk-aware educational articles written to build understanding — not to provide recommendations, predictions or guaranteed outcomes."
      >
        <Link href="/courses" className="btn-primary">
          Explore Structured Courses
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/contact" className="btn-outline">
          Ask a Learning Question
        </Link>
      </PageHero>
      <Section>
        <SectionHeading
          eyebrow="Article Library"
          title={<>Insights for <span className="text-gradient-green">Every Learning Stage</span></>}
          description="Search by topic or filter by category. New educational articles are added as the academy's learning library grows."
        />
        <div className="mt-12">
          <BlogExplorer />
        </div>
      </Section>
      <CtaBand
        title="Turn Reading Into Structured Understanding"
        description="Articles introduce concepts. Structured education helps you connect them into a disciplined learning framework."
        primaryLabel="Explore Courses"
        secondaryLabel="Contact Our Team"
      />
    </>
  );
}

export const dynamic = "force-dynamic";