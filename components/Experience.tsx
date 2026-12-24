"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { experience } from "@/lib/content";
import { Reveal, SpotlightCard } from "./ui";

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-line lg:left-1/2" />
      <motion.span aria-hidden style={{ scaleY }} className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-linear-to-b from-accent to-accent2 lg:left-1/2" />
      {experience.map((e, i) => (
        <li key={e.role} className={`relative pb-8 pl-8 last:pb-0 lg:w-1/2 lg:pb-4 ${i % 2 ? "lg:ml-auto lg:pl-12" : "lg:pl-0 lg:pr-12"}`}>
          <span
            aria-hidden
            className={`absolute left-0 top-7 size-[15px] rounded-full border-2 border-accent bg-bg shadow-[0_0_14px] shadow-accent/60 ${i % 2 ? "lg:-left-[7px]" : "lg:left-auto lg:-right-[8px]"}`}
          />
          <Reveal>
            <SpotlightCard className="p-6">
              <p className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-full bg-accent/10 px-2.5 py-1 text-accent">{e.period}</span>
                <span className="rounded-full bg-accent2/10 px-2.5 py-1 text-accent2">{e.tag}</span>
              </p>
              <h3 className="mt-4 text-lg font-semibold">{e.role}</h3>
              <p className="text-sm text-accent2">{e.org}</p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2"><span aria-hidden className="text-accent">▹</span>{pt}</li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
