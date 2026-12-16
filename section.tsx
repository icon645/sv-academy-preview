import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2 className="font-display text-balance text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.12] text-heading">
        {title}
      </h2>
      {description ? (
        <div className="mt-5 text-[1.02rem] leading-8 text-secondary">{description}</div>
      ) : null}
    </Reveal>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="hero-radial relative overflow-hidden border-b border-line/30 pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="hex-pattern absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-24 top-16 h-80 w-80 rounded-full bg-forest-500/15 blur-[110px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-4xl">
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="font-display text-balance text-[clamp(2.3rem,5.6vw,4.4rem)] font-semibold leading-[1.06] text-heading">
            {title}
          </h1>
          <div className="mt-6 max-w-3xl text-lg leading-8 text-secondary">{description}</div>
          {children ? <div className="mt-9 flex flex-wrap gap-4">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}