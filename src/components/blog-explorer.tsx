"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { blogCategories, blogPosts, formatPostDate } from "@/data/blog";

function ArticleCover({ category, large = false }: { category: string; large?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-forest-600/60 via-forest-800 to-forest-950 ${large ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
      <div className="hex-pattern absolute inset-0 opacity-80" aria-hidden="true" />
      <svg viewBox="0 0 400 220" className="absolute inset-0 h-full w-full opacity-60" aria-hidden="true">
        <path d="M0 180 L45 155 L82 166 L124 124 L168 140 L210 92 L252 112 L296 64 L336 84 L400 34" fill="none" stroke="#68B67D" strokeWidth="2" strokeLinecap="round" />
        <path d="M0 180 L45 155 L82 166 L124 124 L168 140 L210 92 L252 112 L296 64 L336 84 L400 34 L400 220 L0 220 Z" fill="#287A50" fillOpacity="0.14" />
        {[55, 105, 155, 205].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#A8C9AD" strokeOpacity="0.12" strokeDasharray="4 8" />
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <span className="rounded-full border border-line/45 bg-forest-950/80 px-3 py-1.5 font-numeric text-[0.56rem] tracking-[0.18em] text-sage backdrop-blur">
          {category.toUpperCase()}
        </span>
      </div>
    </div>
  );
}

export function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        !normalized ||
        post.title.toLowerCase().includes(normalized) ||
        post.excerpt.toLowerCase().includes(normalized) ||
        post.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const featured = blogPosts.filter((post) => post.featured);

  return (
    <div>
      {category === "All" && !query ? (
        <div className="mb-16">
          <p className="eyebrow">Featured Articles</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {featured.map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`surface-card surface-card-hover group overflow-hidden rounded-3xl ${
                  index === 0 ? "lg:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <ArticleCover category={post.category} large={index === 0} />
                <div className="p-6">
                  <p className="font-numeric text-[0.6rem] tracking-[0.18em] text-muted">
                    {formatPostDate(post.date).toUpperCase()} · {post.readingTime.toUpperCase()}
                  </p>
                  <h3 className={`mt-3 font-display leading-snug text-heading ${index === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-secondary">{post.excerpt}</p>
                  <span className="btn-ghost mt-5 !text-sm">
                    Read article
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="field !pl-11"
            placeholder="Search articles, topics or categories…"
          />
        </div>
        <p className="font-numeric text-xs tracking-[0.16em] text-muted" aria-live="polite">
          {filtered.length} ARTICLE{filtered.length === 1 ? "" : "S"}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {["All", ...blogCategories].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`rounded-full border px-4 py-2 text-xs transition-all ${
              category === item
                ? "border-forest-300 bg-forest-500 text-heading"
                : "border-line/40 bg-forest-800/35 text-secondary hover:border-forest-300/60 hover:text-heading"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post, index) => (
          <motion.div
            key={post.slug}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}
          >
            <Link href={`/blog/${post.slug}`} className="surface-card surface-card-hover group flex h-full flex-col overflow-hidden rounded-3xl">
              <ArticleCover category={post.category} />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-numeric text-[0.58rem] tracking-[0.18em] text-muted">
                  {formatPostDate(post.date).toUpperCase()} · {post.readingTime.toUpperCase()}
                </p>
                <h3 className="mt-3 font-display text-xl leading-snug text-heading">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-secondary">{post.excerpt}</p>
                <span className="btn-ghost mt-5 !text-sm">
                  Read article
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-line/35 bg-forest-800/35 p-10 text-center">
          <p className="font-display text-xl text-heading">No articles found</p>
          <p className="mt-3 text-sm text-secondary">
            Try a different search term or select another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="btn-outline mt-6 !text-sm"
          >
            Reset filters
          </button>
        </div>
      ) : null}
    </div>
  );
}