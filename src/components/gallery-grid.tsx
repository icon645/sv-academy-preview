"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, ImageIcon, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { galleryCategories, galleryItems, type GalleryItem } from "@/data/gallery";

const tones: Record<GalleryItem["tone"], string> = {
  emerald: "from-forest-600/80 via-forest-700 to-forest-900",
  sage: "from-forest-500/60 via-forest-700 to-forest-850",
  deep: "from-forest-800 via-forest-700 to-forest-950",
  moss: "from-forest-400/45 via-forest-700 to-forest-850",
};

function PlaceholderArt({ item }: { item: GalleryItem }) {
  if (item.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
    );
  }
  return (
    <div className={`relative h-full w-full bg-gradient-to-br ${tones[item.tone]}`}>
      <div className="hex-pattern absolute inset-0 opacity-80" aria-hidden="true" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <ImageIcon className="mx-auto h-8 w-8 text-sage/55" aria-hidden="true" />
          <p className="mt-3 font-numeric text-[0.55rem] tracking-[0.22em] text-sage/80">
            VERIFIED PHOTO PENDING
          </p>
        </div>
      </div>
    </div>
  );
}

export function GalleryGrid() {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(
    () =>
      category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category),
    [category]
  );

  const activeItem = activeIndex === null ? null : filtered[activeIndex];

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((current) => (current === null ? null : (current + 1) % filtered.length)),
    [filtered.length]
  );
  const previous = useCallback(
    () =>
      setActiveIndex((current) =>
        current === null ? null : (current - 1 + filtered.length) % filtered.length
      ),
    [filtered.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, next, previous]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {galleryCategories.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            onClick={() => {
              setCategory(item);
              setActiveIndex(null);
            }}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
              category === item
                ? "border-forest-300 bg-forest-500 text-heading"
                : "border-line/40 bg-forest-800/35 text-secondary hover:border-forest-300/60 hover:text-heading"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <motion.div layout={!reduceMotion} className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, index) => (
            <motion.button
              layout={!reduceMotion}
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, delay: (index % 6) * 0.04 }}
              className={`group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl border border-line/35 text-left ${
                index % 5 === 0 ? "aspect-[4/5]" : index % 3 === 0 ? "aspect-[4/3]" : "aspect-square"
              }`}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <PlaceholderArt item={item} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/10 to-transparent" />
              <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-line/40 bg-forest-950/70 text-sage opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-numeric text-[0.56rem] tracking-[0.22em] text-forest-300">
                  {item.category.toUpperCase()}
                </p>
                <p className="mt-1.5 font-display text-lg text-heading">{item.title}</p>
                <p className="mt-1 text-[0.68rem] leading-5 text-muted">Photo placeholder</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {activeItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] grid place-items-center bg-forest-950/95 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} lightbox`}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-line/50 bg-forest-900 text-heading transition-colors hover:border-forest-300"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previous();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line/50 bg-forest-900 text-heading transition-colors hover:border-forest-300 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line/50 bg-forest-900 text-heading transition-colors hover:border-forest-300 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <motion.div
              key={activeItem.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="relative max-h-[82vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-line/45 bg-forest-900"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="aspect-[16/10] w-full">
                <PlaceholderArt item={activeItem} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-numeric text-[0.58rem] tracking-[0.2em] text-forest-300">
                    {activeItem.category.toUpperCase()}
                  </p>
                  <p className="mt-1 font-display text-xl text-heading">{activeItem.title}</p>
                  <p className="mt-1 text-xs text-muted">{activeItem.caption}</p>
                </div>
                <p className="font-numeric text-xs text-muted">
                  {(activeIndex ?? 0) + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}