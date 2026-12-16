import type { ReactNode } from "react";
import { PageHero, Section } from "./ui/section";
import { Reveal } from "./ui/reveal";

export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description}>
        <p className="font-numeric text-[0.65rem] tracking-[0.2em] text-muted">
          LAST UPDATED: {updated.toUpperCase()}
        </p>
      </PageHero>
      <Section>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="mb-10 rounded-2xl border border-line/35 bg-forest-800/40 p-5 text-sm leading-7 text-secondary">
              These documents are provided for general website governance and educational
              transparency. They do not replace independent legal advice for specific situations.
            </div>
          </Reveal>
          <div className="space-y-10">{children}</div>
        </div>
      </Section>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section>
        <h2 className="font-display text-2xl text-heading">{title}</h2>
        <div className="legal-copy mt-4 space-y-4 text-[0.94rem] leading-8 text-secondary [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:text-heading">
          {children}
        </div>
      </section>
    </Reveal>
  );
}