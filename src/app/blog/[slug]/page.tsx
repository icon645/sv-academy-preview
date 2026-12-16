import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { blogPosts, formatPostDate, getPost, getRelatedPosts } from "@/data/blog";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "EducationalOrganization", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    articleSection: post.category,
    inLanguage: "en-IN",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article>
        <header className="hero-radial relative overflow-hidden border-b border-line/30 pb-14 pt-36 md:pb-20 md:pt-44">
          <div className="hex-pattern absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal>
              <Link href="/blog" className="btn-ghost !text-sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All Articles
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-line/45 bg-forest-800/70 px-3 py-1.5 font-numeric text-[0.58rem] tracking-[0.18em] text-sage">
                  {post.category.toUpperCase()}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>
              <h1 className="mt-6 font-display text-balance text-[clamp(2rem,4.8vw,3.7rem)] font-semibold leading-[1.12] text-heading">
                {post.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-secondary">{post.excerpt}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line/30 pt-6 text-xs text-muted">
                <span>By {post.author}</span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span>Educational content · Not investment advice</span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
          <Reveal>
            <div className="mb-12 rounded-2xl border border-line/35 bg-forest-800/40 p-5 text-sm leading-7 text-secondary">
              <span className="font-semibold text-heading">Educational notice:</span> This article
              is for learning and informational purposes only. It does not constitute investment
              advice or a recommendation to buy or sell any financial instrument. Market outcomes
              are not guaranteed.
            </div>
          </Reveal>
          {post.sections.map((section, index) => (
            <Reveal key={section.heading} delay={Math.min(index * 0.04, 0.16)}>
              <section className="mb-12">
                <h2 className="font-display text-[1.7rem] leading-snug text-heading sm:text-[2rem]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-5 text-[1rem] leading-8 text-secondary">
                    {paragraph}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}
          <Reveal>
            <div className="rounded-3xl border border-line/35 bg-forest-900 p-7">
              <p className="font-display text-xl text-heading">Continue learning with structure</p>
              <p className="mt-3 text-sm leading-7 text-secondary">
                Explore the academy's educational areas and confirm current program availability.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/courses" className="btn-primary !text-sm">
                  Explore Courses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href={`/contact?course=${encodeURIComponent(post.category)}`} className="btn-outline !text-sm">
                  Ask a Question
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </article>

      <Section className="border-t border-line/20 bg-forest-900">
        <SectionHeading eyebrow="Keep Reading" title="Related Articles" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {related.map((relatedPost) => (
            <Link
              key={relatedPost.slug}
              href={`/blog/${relatedPost.slug}`}
              className="surface-card surface-card-hover group flex h-full flex-col rounded-3xl p-7"
            >
              <p className="font-numeric text-[0.58rem] tracking-[0.18em] text-forest-300">
                {relatedPost.category.toUpperCase()}
              </p>
              <h3 className="mt-4 font-display text-xl leading-snug text-heading">
                {relatedPost.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-secondary">{relatedPost.excerpt}</p>
              <span className="btn-ghost mt-6 !text-sm">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Learn Beyond the Article"
        description="Build a connected understanding of financial markets with structured education at S.V. Academy, Nagpur."
        primaryLabel="Explore Courses"
        secondaryLabel="Contact Our Team"
      />
    </>
  );
}

export const dynamic = "force-dynamic";