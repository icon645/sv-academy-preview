"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    try {
      sessionStorage.setItem("sv-loader-seen", "1");
    } catch {
      // sessionStorage may be unavailable; the loader still runs once per load.
    }
    const leaveTimer = setTimeout(() => setLeaving(true), 950);
    const removeTimer = setTimeout(() => setVisible(false), 1450);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(removeTimer);
    };
  }, [reduceMotion]);

  if (reduceMotion || !visible) return null;

  return (
    <AnimatePresence>
      {!leaving ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="loader-screen fixed inset-0 z-[100] grid place-items-center bg-forest-950"
          aria-label="Loading S.V. Academy"
          role="status"
        >
          <div className="flex flex-col items-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Logo className="h-20 w-20" withText={false} />
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-6 font-display text-xl tracking-[0.14em] text-heading"
            >
              S.V. ACADEMY
            </motion.p>
            <div className="mt-5 h-px w-44 overflow-hidden bg-forest-700">
              <div className="loader-bar h-full w-1/2 bg-gradient-to-r from-transparent via-forest-300 to-transparent" />
            </div>
            <p className="mt-4 font-numeric text-[0.58rem] tracking-[0.28em] text-muted">
              LEARN · ANALYSE · UNDERSTAND · GROW
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function FounderPortrait({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`surface-card noise-overlay relative overflow-hidden rounded-[2rem] ${
        compact ? "aspect-[4/5]" : "aspect-[4/5]"
      } ${className}`}
      role="img"
      aria-label="Founder portrait placeholder for CA Dheeraj Rawlani — replace with a verified photograph"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-forest-600/30 via-forest-800/55 to-forest-950" />
      <div className="hex-pattern absolute inset-0 opacity-70" aria-hidden="true" />
      <svg viewBox="0 0 320 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="portraitGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#68B67D" stopOpacity="0.3" />
            <stop offset="1" stopColor="#0B1C15" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="132" r="66" fill="#174B35" stroke="#68B67D" strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M56 400c5-82 44-125 104-125s99 43 104 125" fill="#174B35" stroke="#68B67D" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="160" cy="132" r="84" fill="url(#portraitGlow)" />
        <path d="M118 132c0-23 18-42 42-42s42 19 42 42" fill="none" stroke="#A8C9AD" strokeOpacity="0.28" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="rounded-2xl border border-line/40 bg-forest-950/85 p-4 backdrop-blur">
          <p className="font-display text-lg text-heading">CA Dheeraj Rawlani</p>
          <p className="mt-1 text-xs text-sage">Founder – S.V. Academy</p>
          <p className="mt-3 text-[0.65rem] leading-5 text-muted">
            Portrait placeholder — replace with a verified professional photograph.
          </p>
        </div>
      </div>
      <div className="absolute left-5 top-5 rounded-full border border-line/45 bg-forest-950/80 px-3 py-1.5 font-numeric text-[0.55rem] tracking-[0.2em] text-sage">
        FOUNDER
      </div>
    </div>
  );
}