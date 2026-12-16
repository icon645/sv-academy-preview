"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle, Play } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { MarketVisual } from "@/components/market-visual";

const headlineLines = [
  "Understand the Markets.",
  "Build Your Knowledge.",
  "Trade with Discipline.",
];

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 110]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  return (
    <section ref={ref} className="hero-radial relative min-h-[100svh] overflow-hidden">
      <motion.div style={{ y, opacity }} className="absolute inset-0" aria-hidden="true">
        <div className="hex-pattern absolute inset-0 opacity-80" />
        <div className="absolute left-[6%] top-[18%] h-72 w-72 rounded-full bg-forest-500/12 blur-[110px]" />
        <div className="absolute bottom-[10%] right-[4%] h-96 w-96 rounded-full bg-forest-400/10 blur-[130px]" />
        <svg className="spin-slower absolute -right-28 top-24 h-[520px] w-[520px] opacity-25" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="82" fill="none" stroke="#68B67D" strokeWidth="0.5" strokeDasharray="2 8" />
          <circle cx="100" cy="100" r="62" fill="none" stroke="#A8C9AD" strokeWidth="0.4" strokeDasharray="1 6" />
          <path d="M100 18 171 59v82l-71 41-71-41V59l71-41Z" fill="none" stroke="#68B67D" strokeWidth="0.5" />
        </svg>
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-32 sm:px-8 md:pt-40 lg:grid-cols-[1.08fr_0.92fr] lg:pb-28 lg:pt-44">
        <div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-line/45 bg-forest-800/45 px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-forest-300" />
            </span>
            <span className="font-numeric text-[0.62rem] tracking-[0.22em] text-sage">
              FINANCIAL MARKET EDUCATION · NAGPUR
            </span>
          </motion.div>

          <h1 className="font-display text-balance text-[clamp(2.55rem,5.8vw,5rem)] font-semibold leading-[1.04] text-heading">
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${index === 2 ? "text-gradient-green" : ""}`}
                  initial={reduceMotion ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.15 + index * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-7 max-w-2xl text-[1.02rem] leading-8 text-secondary"
          >
            Discover the world of financial markets through structured education, practical
            understanding, analytical thinking, and disciplined learning at S.V. Academy, Nagpur.
          </motion.p>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.82 }}
            className="mt-6 font-numeric text-[0.68rem] tracking-[0.3em] text-forest-300"
          >
            LEARN. ANALYSE. UNDERSTAND. GROW.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link href="/courses" className="btn-primary">
              Explore Our Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/founder" className="btn-outline">
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Meet Our Founder
            </Link>
            <Link href="/contact" className="btn-ghost !px-3">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire Now
            </Link>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.15 }}
            className="mt-11 grid max-w-xl grid-cols-3 gap-4 border-t border-line/30 pt-6"
          >
            {[
              { value: "08", label: "Market learning areas" },
              { value: "04", label: "Structured phases" },
              { value: "01", label: "Risk-first approach" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-numeric text-2xl font-medium text-heading sm:text-3xl">{stat.value}</p>
                <p className="mt-1.5 text-[0.7rem] leading-5 text-muted sm:text-xs">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[520px] lg:mx-0"
        >
          <MarketVisual />
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-5 flex justify-center">
        <a
          href="#introduction"
          className="flex flex-col items-center gap-2 text-muted transition-colors hover:text-sage"
          aria-label="Scroll to introduction"
        >
          <span className="font-numeric text-[0.55rem] tracking-[0.3em]">SCROLL</span>
          <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function MarketTicker() {
  const items = [
    "Stock Market Fundamentals",
    "Technical Analysis",
    "Equity Research",
    "Futures & Options",
    "Risk Management",
    "Commodities",
    "Forex Markets",
    "Cryptocurrency Education",
  ];
  const track = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line/25 bg-forest-900/70 py-4">
      <div className="ticker-track flex w-max items-center gap-10">
        {track.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10">
            <span className="font-numeric text-[0.68rem] tracking-[0.24em] text-secondary">{item.toUpperCase()}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-forest-400" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}