"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Category, projects } from "@/lib/content";
import { CaseStudy } from "./CaseStudy";
import { Tags } from "./Section";
import { Visual } from "./Visuals";
import { Tilt } from "./fx";

const filters: ("All" | Category)[] = ["All", "Full-stack", "AI / ML", "Systems"];

export function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => filter === "All" || p.categories.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full border px-4 py-2 font-mono text-xs transition-colors ${filter === f ? "border-accent text-bg" : "border-line text-muted hover:text-ink"}`}
          >
            {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-accent" />}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>

      {/* Cards stack over each other while scrolling on large, tall screens */}
      <div className="flex flex-col gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ "--i": i } as React.CSSProperties}
              className="stack-card overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_-20px_40px_-20px_rgb(0_0_0/0.8)]"
            >
              <div className="grid lg:grid-cols-2">
                <div className={`relative border-b border-line bg-bg/60 p-4 sm:p-6 lg:border-b-0 ${i % 2 ? "lg:order-2 lg:border-l" : "lg:border-r"}`}>
                  <div aria-hidden className="grid-lines absolute inset-0" />
                  <Tilt max={6} className="relative h-full min-h-56 lg:min-h-96">
                    <Visual project={p} />
                  </Tilt>
                </div>
                <div className="flex flex-col gap-4 p-6 sm:p-8">
                  <p className="flex items-center justify-between gap-3 font-mono text-xs text-accent">
                    {p.kicker}
                    <span aria-hidden className="text-4xl font-bold text-line">0{i + 1}</span>
                  </p>
                  <h3 className="text-2xl font-semibold sm:text-3xl">{p.title}</h3>
                  <p className="text-sm leading-6 text-muted">{p.description}</p>
                  <ul className="space-y-1.5 text-sm leading-6 text-muted">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2"><span aria-hidden className="text-accent">▹</span>{f}</li>
                    ))}
                  </ul>
                  <Tags items={p.stack} />
                  <div className="mt-auto flex flex-wrap gap-3 pt-2 text-sm font-semibold">
                    <CaseStudy project={p} />
                    {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="shine rounded-xl bg-accent px-5 py-2.5 text-bg">Live demo ↗</a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line px-5 py-2.5 hover:border-accent2/60">Source code ↗</a>}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
