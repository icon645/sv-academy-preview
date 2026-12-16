"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const policySlides = [
  {
    title: "Genuine experiences only",
    text: "Student testimonials will be published only when supplied or verified by S.V. Academy and shared with the learner's permission.",
  },
  {
    title: "No fabricated ratings or success stories",
    text: "We do not invent student names, review counts, ratings, trading profits or success claims. Trust begins with honest representation.",
  },
  {
    title: "Verified testimonials will appear here",
    text: "Once the academy shares authentic learner experiences, this space becomes a rotating testimonial carousel with real names and verified feedback.",
  },
];

export function TestimonialCarousel({ showCta = true }: { showCta?: boolean }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const next = useCallback(() => setIndex((current) => (current + 1) % policySlides.length), []);
  const previous = () =>
    setIndex((current) => (current - 1 + policySlides.length) % policySlides.length);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [next, reduceMotion]);

  const slide = policySlides[index];

  return (
    <div className="surface-card noise-overlay relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
      <div className="hex-pattern absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <Quote className="h-10 w-10 text-forest-300/70" aria-hidden="true" />
          <span className="inline-flex items-center gap-2 rounded-full border border-line/40 bg-forest-900/70 px-3 py-1.5 text-[0.62rem] tracking-[0.16em] text-sage">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            VERIFIED CONTENT POLICY
          </span>
        </div>
        <div className="min-h-[190px] py-8 sm:min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.45 }}
            >
              <h3 className="font-display text-2xl leading-snug text-heading sm:text-3xl">
                “{slide.title}”
              </h3>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-secondary sm:text-base">
                {slide.text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line/30 pt-6">
          <div className="flex items-center gap-2" aria-label="Testimonial policy slides">
            {policySlides.map((item, dotIndex) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setIndex(dotIndex)}
                aria-label={`Show slide ${dotIndex + 1}`}
                aria-current={index === dotIndex}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === dotIndex ? "w-8 bg-forest-300" : "w-3 bg-line/60 hover:bg-sage"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-line/50 text-sage transition-colors hover:border-forest-300 hover:bg-forest-500/25 hover:text-heading"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-line/50 text-sage transition-colors hover:border-forest-300 hover:bg-forest-500/25 hover:text-heading"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        {showCta ? (
          <div className="mt-6">
            <Link href="/testimonials" className="btn-ghost !text-sm">
              Read our testimonial policy
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}