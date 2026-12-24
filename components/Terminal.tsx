"use client";

import { FormEvent, useRef, useState } from "react";
import { experience, projects, site, skills } from "@/lib/content";

type Entry = { cmd: string; out: string[] };

const commands: Record<string, () => string[]> = {
  help: () => ["about · projects · experience · skills · contact · resume · github · clear"],
  about: () => [`${site.name}, ${site.role}`, "B.Tech CSE (Data Science), BIT Durg, 2027"],
  projects: () => projects.map((p) => `${p.slug.padEnd(24)}${p.stack[0]}`),
  experience: () => experience.map((e) => `${e.period.padEnd(13)}${e.org}`),
  skills: () => skills.map((s) => `${s.group}: ${s.items.join(", ")}`),
  contact: () => [site.email, site.linkedin.replace("https://", ""), site.github.replace("https://", "")],
  resume: () => ["Downloading resume…"],
  github: () => ["Opening GitHub…"],
};

const initial: Entry[] = [{ cmd: "about", out: commands.about() }];
const chips = ["projects", "experience", "skills", "contact"];

export function Terminal() {
  const [log, setLog] = useState<Entry[]>(initial);
  const [value, setValue] = useState("");
  const body = useRef<HTMLDivElement>(null);

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setValue("");
    if (cmd === "clear") return setLog([]);
    if (cmd === "resume") {
      const a = document.createElement("a");
      a.href = site.resume;
      a.download = "";
      a.click();
    }
    if (cmd === "github") window.open(site.github, "_blank", "noopener,noreferrer");
    const out = Object.hasOwn(commands, cmd) ? commands[cmd]() : [`command not found: ${cmd}. Try "help".`];
    setLog((l) => [...l.slice(-20), { cmd, out }]);
    requestAnimationFrame(() => body.current?.scrollTo({ top: body.current.scrollHeight }));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    run(value);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-2xl shadow-accent2/10">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-red-400/80" />
        <span className="size-3 rounded-full bg-amber-300/80" />
        <span className="size-3 rounded-full bg-accent/80" />
        <span className="ml-2 font-mono text-xs text-muted">manish@portfolio: ~</span>
      </div>
      <div ref={body} aria-live="polite" tabIndex={0} aria-label="Terminal output" className="h-64 overflow-auto p-4 font-mono text-[13px] leading-6">
        {log.map((e, i) => (
          <div key={i} className="mb-3">
            <p><span className="text-accent">$</span> {e.cmd}</p>
            {e.out.map((line, j) => (
              <p key={j} className="whitespace-pre-wrap break-words text-muted">{line}</p>
            ))}
          </div>
        ))}
        <form onSubmit={submit} className="flex items-center gap-2">
          <span aria-hidden className="text-accent">$</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label="Type a terminal command"
            placeholder='type "help"'
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted/60 sm:text-[13px]"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line p-3">
        {chips.map((c) => (
          <button key={c} type="button" onClick={() => run(c)} className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-muted hover:border-accent/50 hover:text-accent">
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
