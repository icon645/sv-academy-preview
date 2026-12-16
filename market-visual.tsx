"use client";

import { motion, useReducedMotion } from "framer-motion";

type Candle = { x: number; open: number; close: number; high: number; low: number; up: boolean };

const candles: Candle[] = [
  { x: 8, open: 158, close: 132, high: 124, low: 170, up: true },
  { x: 30, open: 132, close: 146, high: 126, low: 156, up: false },
  { x: 52, open: 146, close: 118, high: 108, low: 152, up: true },
  { x: 74, open: 118, close: 128, high: 110, low: 138, up: false },
  { x: 96, open: 128, close: 96, high: 88, low: 134, up: true },
  { x: 118, open: 96, close: 108, high: 90, low: 118, up: false },
  { x: 140, open: 108, close: 78, high: 70, low: 114, up: true },
  { x: 162, open: 78, close: 92, high: 72, low: 102, up: false },
  { x: 184, open: 92, close: 62, high: 54, low: 98, up: true },
  { x: 206, open: 62, close: 76, high: 56, low: 86, up: false },
  { x: 228, open: 76, close: 46, high: 38, low: 82, up: true },
  { x: 250, open: 46, close: 60, high: 40, low: 70, up: false },
  { x: 272, open: 60, close: 34, high: 26, low: 66, up: true },
  { x: 294, open: 34, close: 50, high: 28, low: 60, up: false },
  { x: 316, open: 50, close: 22, high: 16, low: 56, up: true },
];

export function MarketVisual({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-forest-600/25 via-transparent to-forest-500/10 blur-2xl"
        aria-hidden="true"
      />
      <div className="surface-card noise-overlay relative overflow-hidden rounded-[2rem] p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-numeric text-[0.62rem] tracking-[0.22em] text-muted">MARKET STRUCTURE</p>
            <p className="mt-1 font-display text-lg text-heading">Educational Chart Study</p>
          </div>
          <span className="rounded-full border border-line/50 bg-forest-800/70 px-3 py-1.5 font-numeric text-[0.62rem] tracking-widest text-sage">
            ILLUSTRATION
          </span>
        </div>
        <svg viewBox="0 0 340 210" className="h-auto w-full" role="img" aria-label="Abstract candlestick chart illustration used for decorative education visuals">
          <defs>
            <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#68B67D" stopOpacity="0.28" />
              <stop offset="1" stopColor="#68B67D" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#287A50" />
              <stop offset="0.55" stopColor="#68B67D" />
              <stop offset="1" stopColor="#A8C9AD" />
            </linearGradient>
          </defs>
          {[30, 70, 110, 150, 190].map((y) => (
            <line key={y} x1="0" x2="340" y1={y} y2={y} stroke="#456B50" strokeOpacity="0.22" strokeDasharray="3 6" />
          ))}
          <motion.path
            d="M0 178 L20 164 L44 168 L66 142 L88 150 L110 118 L132 126 L154 96 L176 104 L198 78 L220 88 L242 60 L264 72 L286 48 L308 56 L340 28 L340 210 L0 210 Z"
            fill="url(#areaFill)"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4 }}
          />
          {candles.map((candle, index) => {
            const top = Math.min(candle.open, candle.close);
            const height = Math.max(Math.abs(candle.open - candle.close), 3);
            const color = candle.up ? "#68B67D" : "#852F32";
            return (
              <motion.g
                key={candle.x}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 + index * 0.05 }}
              >
                <line x1={candle.x + 6} x2={candle.x + 6} y1={candle.high} y2={candle.low} stroke={color} strokeWidth="1.4" strokeOpacity="0.85" />
                <rect x={candle.x} y={top} width="12" height={height} rx="2" fill={color} fillOpacity={candle.up ? 0.9 : 0.72} />
              </motion.g>
            );
          })}
          <motion.path
            d="M6 168 L36 146 L58 126 L80 128 L102 100 L124 106 L146 82 L168 88 L190 66 L212 74 L234 50 L256 58 L278 38 L300 44 L322 24"
            fill="none"
            stroke="url(#lineStroke)"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease: "easeInOut", delay: 0.4 }}
          />
          <circle cx="322" cy="24" r="4" fill="#A8C9AD" className={reduceMotion ? "" : "pulse-glow"} />
        </svg>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Structure", value: "Trend" },
            { label: "Focus", value: "Risk" },
            { label: "Method", value: "Process" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-line/30 bg-forest-900/60 px-3 py-3">
              <p className="font-numeric text-[0.56rem] tracking-[0.18em] text-muted">{item.label.toUpperCase()}</p>
              <p className="mt-1 font-display text-sm text-heading">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="float-slow absolute -right-4 -top-6 hidden h-20 w-20 place-items-center rounded-2xl border border-line/40 bg-forest-800/80 shadow-2xl backdrop-blur sm:grid">
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <path d="M20 3 35 12v16L20 37 5 28V12L20 3Z" fill="none" stroke="#68B67D" strokeWidth="1.2" />
          <path d="M20 3v17m0 0 15-9m-15 9L5 12m15 9v16" stroke="#A8C9AD" strokeOpacity="0.55" strokeWidth="0.8" />
        </svg>
      </div>
      <div className="float-slow absolute -bottom-6 -left-4 hidden rounded-2xl border border-line/40 bg-forest-800/85 px-5 py-4 shadow-2xl backdrop-blur [animation-delay:1.4s] sm:block">
        <p className="font-numeric text-[0.58rem] tracking-[0.2em] text-muted">LEARNING PATH</p>
        <p className="mt-1 font-display text-sm text-heading">Fundamentals → Discipline</p>
      </div>
    </div>
  );
}