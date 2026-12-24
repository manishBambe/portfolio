"use client";

import { KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { nav, projects, site } from "@/lib/content";

import { QUICK_VIEW_EVENT } from "./QuickView";

type Action = { label: string; hint: string; run: () => void };

const open = (url: string) => window.open(url, "_blank", "noopener,noreferrer");
const go = (id: string) => document.getElementById(id)?.scrollIntoView();

const actions: Action[] = [
  { label: "30-second summary", hint: "recruiter", run: () => dispatchEvent(new Event(QUICK_VIEW_EVENT)) },
  ...nav.map((n) => ({ label: `Go to ${n.label}`, hint: "section", run: () => go(n.id) })),
  ...projects.filter((p) => p.live).map((p) => ({ label: `${p.title} live demo`, hint: "link", run: () => open(p.live!) })),
  ...projects.filter((p) => p.repo).map((p) => ({ label: `${p.title} source`, hint: "link", run: () => open(p.repo!) })),
  {
    label: "Download resume",
    hint: "pdf",
    run: () => Object.assign(document.createElement("a"), { href: site.resume, download: "" }).click(),
  },
  { label: "Email me", hint: "contact", run: () => (location.href = `mailto:${site.email}`) },
  { label: "Open GitHub", hint: "link", run: () => open(site.github) },
  { label: "Open LinkedIn", hint: "link", run: () => open(site.linkedin) },
];

export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const found = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  const show = useCallback(() => {
    setQuery("");
    setIndex(0);
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [show]);

  function choose(a: Action) {
    dialog.current?.close();
    a.run();
  }

  function keys(e: KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setIndex((i) => (i + step + found.length) % Math.max(found.length, 1));
    }
    if (e.key === "Enter" && found[index]) {
      e.preventDefault();
      choose(found[index]);
    }
  }

  return (
    <>
      <button type="button" onClick={show} aria-label="Open command menu" className="rounded-lg border border-line px-3 py-1.5 font-mono text-xs text-muted hover:border-accent2/60 hover:text-ink">
        <span className="lg:hidden">Search</span>
        <span className="hidden lg:inline">Ctrl K</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Command menu"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="mx-auto mt-[12vh] w-[min(92vw,520px)] rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={keys}
          placeholder="Search sections, links, actions…"
          aria-label="Search commands"
          className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none"
        />
        <ul className="max-h-[50vh] overflow-auto p-2">
          {found.map((a, i) => (
            <li key={a.label}>
              <button
                type="button"
                onClick={() => choose(a)}
                onPointerEnter={() => setIndex(i)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${i === index ? "bg-accent/10 text-accent" : ""}`}
              >
                {a.label}
                <span className="font-mono text-xs text-muted">{a.hint}</span>
              </button>
            </li>
          ))}
          {!found.length && <li className="px-3 py-4 text-sm text-muted">Nothing found.</li>}
        </ul>
      </dialog>
    </>
  );
}
