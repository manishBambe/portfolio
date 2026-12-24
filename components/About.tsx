"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { Terminal } from "./Terminal";
import { Reveal, SpotlightCard } from "./ui";

const principles = [
  { icon: "◎", title: "Real users first", text: "Officers and residents aren't all technical. I design for phones, Hindi and English, and patchy connectivity." },
  { icon: "∿", title: "Data to decisions", text: "My Data Science track shows up in toll-data analysis, retrieval pipelines and explainable risk models." },
  { icon: "⚡", title: "AI as a multiplier", text: "I use LLMs and AI tools to move from problem statement to working software faster." },
];

const code: [string, string][] = [
  ["name", `"${site.name}"`],
  ["degree", `"B.Tech CSE (Data Science)"`],
  ["stack", `["Python", "Java", "TypeScript", "React"]`],
  ["domains", `["GovTech", "AI / ML", "Full-stack"]`],
  ["openTo", `["SDE Intern", "Software Developer"]`],
];

function Clock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" })), 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

export function About() {
  return (
    <div className="grid gap-4 lg:grid-cols-6">
      <Reveal className="lg:col-span-4">
        <SpotlightCard className="h-full p-6 sm:p-8">
          <p className="text-lg leading-8 text-muted">
            I&apos;m a Computer Science (Data Science) student who learns fastest on <span className="text-ink">real problems</span>. In 2026 that
            meant working with a district administration and police: <span className="text-ink">digitizing challans</span>, finding patterns in{" "}
            <span className="text-ink">toll data</span> and giving citizens a way to file complaints on <span className="text-ink">WhatsApp</span>.
            Alongside that I build full-stack and AI projects, and I&apos;ve learned to work with stakeholders, not just code.
          </p>
        </SpotlightCard>
      </Reveal>
      <Reveal delay={0.08} className="lg:col-span-2">
        <SpotlightCard className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
          <p className="font-mono text-xs text-muted">LOCAL TIME · IST</p>
          <p className="text-gradient font-mono text-4xl font-semibold"><Clock /></p>
          <p className="text-sm text-muted">📍 {site.location}</p>
        </SpotlightCard>
      </Reveal>
      <Reveal className="min-w-0 lg:col-span-3">
        <SpotlightCard className="h-full overflow-hidden">
          <p className="border-b border-line px-5 py-3 font-mono text-xs text-muted">developer.ts</p>
          <pre className="whitespace-pre-wrap break-words p-5 font-mono text-[13px] leading-7">
            <code>
              <span className="text-accent2">const</span> developer = {"{"}
              {code.map(([k, v]) => (
                <span key={k} className="block pl-5">
                  <span className="text-muted">{k}:</span> <span className="text-accent">{v}</span>,
                </span>
              ))}
              {"}"};
            </code>
          </pre>
        </SpotlightCard>
      </Reveal>
      <Reveal delay={0.08} className="min-w-0 lg:col-span-3">
        <Terminal />
      </Reveal>
      {principles.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.08} className="lg:col-span-2">
          <SpotlightCard className="h-full p-6">
            <span aria-hidden className="grid size-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-xl text-accent">{p.icon}</span>
            <h3 className="mt-4 font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{p.text}</p>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  );
}
