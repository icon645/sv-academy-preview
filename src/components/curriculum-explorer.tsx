"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { curriculum } from "@/data/curriculum";

export function CurriculumExplorer() {
  const [activePhase, setActivePhase] = useState(0);
  const [openModule, setOpenModule] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();
  const phase = curriculum[activePhase];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
      <div className="relative">
        <div className="absolute bottom-6 left-[23px] top-6 w-px bg-line/30" aria-hidden="true" />
        <div className="space-y-3">
          {curriculum.map((item, index) => {
            const active = index === activePhase;
            return (
              <button
                key={item.phase}
                type="button"
                onClick={() => {
                  setActivePhase(index);
                  setOpenModule(0);
                }}
                className={`relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                  active
                    ? "border-forest-300/55 bg-forest-800/70 shadow-[0_14px_36px_rgba(0,0,0,0.28)]"
                    : "border-transparent hover:border-line/35 hover:bg-forest-800/30"
                }`}
                aria-current={active ? "step" : undefined}
              >
                <span
                  className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border font-numeric text-xs ${
                    active
                      ? "border-forest-300 bg-forest-500 text-heading"
                      : "border-line/50 bg-forest-900 text-muted"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-numeric text-[0.6rem] tracking-[0.2em] text-forest-300">
                    {item.phase.toUpperCase()}
                  </span>
                  <span className={`mt-1 block font-display text-lg ${active ? "text-heading" : "text-secondary"}`}>
                    {item.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <AnimatePresence mode="wait">
          <motion.div
            key={phase.phase}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            <div className="surface-card rounded-[2rem] p-7 sm:p-9">
              <p className="eyebrow">{phase.phase}</p>
              <h3 className="mt-3 font-display text-3xl text-heading">{phase.title}</h3>
              <p className="mt-4 text-sm leading-7 text-secondary">{phase.summary}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {phase.objectives.map((objective) => (
                  <div key={objective} className="flex items-start gap-2.5 rounded-xl border border-line/25 bg-forest-900/55 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                    <span className="text-xs leading-6 text-secondary">{objective}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {phase.modules.map((module, index) => {
                const open = openModule === index;
                return (
                  <div
                    key={module.name}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      open ? "border-forest-300/55 bg-forest-800/55" : "border-line/30 bg-forest-800/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenModule(open ? null : index)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-numeric text-[0.62rem] tracking-[0.18em] text-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-lg text-heading">{module.name}</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-forest-300 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open ? (
                        <motion.div
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <ul className="flex flex-wrap gap-2 px-5 pb-5 pl-[3.75rem]">
                            {module.topics.map((topic) => (
                              <li
                                key={topic}
                                className="rounded-full border border-line/35 bg-forest-900/70 px-3 py-1.5 text-xs text-secondary"
                              >
                                {topic}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}