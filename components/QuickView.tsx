"use client";

import { useEffect, useState } from "react";
import { quickFacts, site } from "@/lib/content";
import { Modal } from "./Modal";
import { CopyEmail } from "./Contact";

export const QUICK_VIEW_EVENT = "open-quick-view";

/** One-screen summary for people with half a minute. */
export function QuickView() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    addEventListener(QUICK_VIEW_EVENT, show);
    return () => removeEventListener(QUICK_VIEW_EVENT, show);
  }, []);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl border border-accent2/50 bg-accent2/10 px-6 py-3 text-sm font-semibold text-accent2 transition hover:-translate-y-0.5 hover:bg-accent2/20">
        ⚡ Recruiter? 30-sec view
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={`${site.name} · at a glance`}>
        <dl className="divide-y divide-line">
          {quickFacts.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[130px_1fr]">
              <dt className="font-mono text-xs text-accent">{k}</dt>
              <dd className="text-sm leading-6">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={site.resume} download className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-bg">Download resume</a>
          <a href={`mailto:${site.email}`} className="rounded-xl border border-line px-5 py-3 text-sm font-semibold">Email me</a>
          <CopyEmail />
        </div>
      </Modal>
    </>
  );
}
