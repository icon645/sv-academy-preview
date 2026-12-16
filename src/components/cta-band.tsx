import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Reveal } from "./ui/reveal";
import { Container } from "./ui/section";

export function CtaBand({
  title = "Start Your Financial Market Learning Journey",
  description = "Develop your understanding of financial markets with structured education at S.V. Academy.",
  primaryHref = "/courses",
  primaryLabel = "Explore Courses",
  secondaryHref = "/contact",
  secondaryLabel = "Contact Our Team",
}: {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="pb-20 pt-4 md:pb-28">
      <Container>
        <Reveal>
          <div className="noise-overlay relative overflow-hidden rounded-[2rem] border border-line/45 bg-gradient-to-br from-forest-800 via-forest-700 to-forest-900 px-6 py-12 sm:px-12 md:py-16">
            <div className="hex-pattern absolute inset-0" aria-hidden="true" />
            <div
              className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-forest-400/20 blur-[90px]"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">Admissions & Enquiries</p>
                <h2 className="font-display text-balance text-[clamp(1.8rem,3.8vw,2.8rem)] font-semibold leading-tight text-heading">
                  {title}
                </h2>
                <p className="mt-4 text-base leading-8 text-secondary">{description}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link href={primaryHref} className="btn-primary">
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href={secondaryHref} className="btn-outline">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {secondaryLabel}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}