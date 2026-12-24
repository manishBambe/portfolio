"use client";

import { useState } from "react";
import type { Project } from "@/lib/content";
import { Modal } from "./Modal";
import { Tags } from "./Section";

export function CaseStudy({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl border border-accent/50 px-5 py-2.5 text-accent hover:bg-accent/10">
        Case study →
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={p.title}>
        <h4 className="font-mono text-xs text-accent">THE PROBLEM</h4>
        <p className="mt-2 text-sm leading-7 text-muted">{p.problem}</p>
        <h4 className="mt-6 font-mono text-xs text-accent">HOW IT FLOWS</h4>
        <ol className="mt-3">
          {p.flow.map((step, i) => (
            <li key={step} className="relative flex items-center gap-3 pb-4 text-sm last:pb-0">
              {i < p.flow.length - 1 && <span aria-hidden className="flow-line absolute left-[13px] top-7 h-4 w-px" />}
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-accent/50 font-mono text-xs text-accent">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <h4 className="mt-6 font-mono text-xs text-accent">ENGINEERING DECISIONS</h4>
        <ul className="mt-2 space-y-2 text-sm leading-6 text-muted">
          {p.decisions.map((d) => (
            <li key={d} className="flex gap-2"><span aria-hidden className="text-accent">▹</span>{d}</li>
          ))}
        </ul>
        <div className="mt-6"><Tags items={p.stack} /></div>
      </Modal>
    </>
  );
}
