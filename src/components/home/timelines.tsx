"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    number: "01",
    title: "Learn the Fundamentals",
    description:
      "Start with market structure, participants, exchanges and terminology so every later concept has a clear foundation.",
  },
  {
    number: "02",
    title: "Understand Market Behaviour",
    description:
      "Study how price, volume, sentiment and global influences interact, without treating any single move as predictable.",
  },
  {
    number: "03",
    title: "Develop Analytical Skills",
    description:
      "Build structured chart-reading, research and documentation habits that turn information into reviewable analysis.",
  },
  {
    number: "04",
    title: "Understand Risk Management",
    description:
      "Place exposure, position sizing, capital preservation and emotional discipline at the centre of every learning exercise.",
  },
  {
    number: "05",
    title: "Build Independent Thinking",
    description:
      "Learn to evaluate scenarios, question assumptions and make informed decisions rather than depend on tips or shortcuts.",
  },
];

export function LearningApproach() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <Reveal>
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow mb-4">Our Learning Approach</p>
          <h2 className="font-display text-balance text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight text-heading">
            From Fundamentals to Market Understanding
          </h2>
          <p className="mt-5 text-base leading-8 text-secondary">
            A progressive learning path that connects concepts, practice and discipline. Select a
            stage to explore how understanding is built step by step.
          </p>
          <div className="mt-8 rounded-2xl border border-line/35 bg-forest-800/45 p-6">
            <p className="font-numeric text-[0.62rem] tracking-[0.22em] text-muted">
              CURRENT STAGE
            </p>
            <p className="mt-3 font-display text-2xl text-heading">
              {steps[active].number} — {steps[active].title}
            </p>
            <motion.p
              key={active}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-3 text-sm leading-7 text-secondary"
            >
              {steps[active].description}
            </motion.p>
          </div>
        </div>
      </Reveal>

      <div className="relative">
        <div className="absolute bottom-6 left-[27px] top-6 w-px bg-line/30" aria-hidden="true" />
        <motion.div
          className="absolute left-[27px] top-6 w-px origin-top bg-gradient-to-b from-forest-300 to-forest-500"
          initial={false}
          animate={{ height: `calc(${(active / (steps.length - 1)) * 100}% - 24px)` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
        <ol className="space-y-4">
          {steps.map((step, index) => {
            const isActive = active === index;
            return (
              <li key={step.number}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  className={`group relative flex w-full items-start gap-5 rounded-2xl border p-5 text-left transition-all duration-400 sm:p-6 ${
                    isActive
                      ? "border-forest-300/55 bg-forest-800/60 shadow-[0_18px_45px_rgba(0,0,0,0.3)]"
                      : "border-transparent bg-transparent hover:border-line/30 hover:bg-forest-800/25"
                  }`}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span
                    className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border font-numeric text-sm transition-all duration-400 ${
                      isActive
                        ? "border-forest-300 bg-forest-500 text-heading shadow-[0_0_24px_rgba(54,133,83,0.4)]"
                        : "border-line/50 bg-forest-900 text-muted group-hover:border-forest-300/60 group-hover:text-sage"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span>
                    <span
                      className={`block font-display text-xl transition-colors ${
                        isActive ? "text-heading" : "text-secondary group-hover:text-heading"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span className="mt-2 block text-sm leading-7 text-muted">
                      {step.description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function CurriculumTimeline() {
  return (
    <div className="relative">
      <div className="absolute bottom-0 left-[19px] top-0 w-px bg-line/30 md:left-1/2" aria-hidden="true" />
      <div className="space-y-8 md:space-y-12">
        {[
          {
            phase: "Phase 01",
            title: "Technical Analysis",
            topics: ["Chart Reading", "Candlestick Concepts", "Trends", "Technical Indicators", "Price Action Fundamentals"],
          },
          {
            phase: "Phase 02",
            title: "Futures & Options",
            topics: ["Derivatives Introduction", "Futures Concepts", "Options Fundamentals", "Market Structure", "Derivatives Risk Awareness"],
          },
          {
            phase: "Phase 03",
            title: "Risk & Life Management",
            topics: ["Risk Awareness", "Capital Preservation Concepts", "Trading Psychology", "Emotional Discipline", "Decision-Making"],
          },
          {
            phase: "Phase 04",
            title: "Commodities & Forex",
            topics: ["Commodity Market Fundamentals", "Currency Markets", "Global Financial Market Concepts", "Market Participants", "Market Analysis"],
          },
        ].map((phase, index) => (
          <Reveal key={phase.phase} delay={index * 0.06}>
            <div
              className={`relative grid items-center gap-6 md:grid-cols-2 md:gap-14 ${
                index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="pl-14 md:pl-0">
                <div
                  className={`surface-card surface-card-hover rounded-3xl p-6 sm:p-8 ${
                    index % 2 === 1 ? "md:text-right" : ""
                  }`}
                >
                  <p className="eyebrow">{phase.phase}</p>
                  <h3 className="mt-3 font-display text-2xl text-heading">{phase.title}</h3>
                  <ul className={`mt-5 space-y-2.5 ${index % 2 === 1 ? "md:flex md:flex-col md:items-end" : ""}`}>
                    {phase.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2.5 text-sm text-secondary">
                        <span className={`h-1 w-1 rounded-full bg-forest-300 ${index % 2 === 1 ? "md:order-2" : ""}`} />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="hidden md:block" />
              <span className="absolute left-0 top-8 grid h-10 w-10 place-items-center rounded-full border border-forest-300/60 bg-forest-800 font-numeric text-xs text-sage shadow-[0_0_20px_rgba(54,133,83,0.3)] md:left-1/2 md:-translate-x-1/2">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}