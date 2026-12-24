"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import { CommandPalette } from "./CommandPalette";

const dock = [
  { id: "top", label: "Home", d: "M3 11l9-8 9 8M5 10v10h14V10" },
  { id: "experience", label: "Work", d: "M4 8h16v11H4zM9 8V5h6v3" },
  { id: "projects", label: "Projects", d: "M8 7l-5 5 5 5M16 7l5 5-5 5" },
  { id: "skills", label: "Skills", d: "M13 2L4 14h7l-1 8 9-12h-7z" },
  { id: "contact", label: "Contact", d: "M3 6h18v12H3zM3 7l9 7 9-7" },
];

export function Header() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("#top, main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-line/80 bg-bg/70 px-4 backdrop-blur-xl">
          <a href="#top" className="font-mono text-sm font-semibold">
            <span className="text-accent">&gt;_</span> manish.dev
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "location" : undefined}
                className={`relative rounded-lg px-3 py-1.5 text-sm transition-colors hover:text-ink ${active === n.id ? "text-accent" : "text-muted"}`}
              >
                {active === n.id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-accent/10" />}
                <span className="relative">{n.label}</span>
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <CommandPalette />
            <a href={site.resume} download className="rounded-lg border border-accent/50 px-3 py-1.5 text-sm text-accent hover:bg-accent/10">
              Resume
            </a>
          </div>
        </div>
      </header>

      {/* App-style bottom bar on phones and tablets */}
      <nav aria-label="Quick" className="fixed inset-x-3 bottom-3 z-40 mb-[env(safe-area-inset-bottom)] grid grid-cols-5 rounded-2xl border border-line bg-surface/90 p-1.5 shadow-2xl backdrop-blur-xl lg:hidden">
        {dock.map((d) => (
          <a
            key={d.id}
            href={`#${d.id}`}
            aria-current={active === d.id ? "location" : undefined}
            className={`relative flex flex-col items-center gap-1 rounded-xl py-2 text-[10px] ${active === d.id ? "text-accent" : "text-muted"}`}
          >
            {active === d.id && <motion.span layoutId="dock-pill" className="absolute inset-0 rounded-xl bg-accent/10" />}
            <svg aria-hidden viewBox="0 0 24 24" className="relative size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={d.d} />
            </svg>
            <span className="relative">{d.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
