import type { ReactNode } from "react";
import { Reveal } from "./ui";

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-28">
      <Reveal className="mb-12 max-w-2xl">
        <p aria-hidden className="mb-3 font-mono text-sm text-accent">~/{id}</p>
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {intro && <p className="mt-4 text-muted">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-muted">{t}</li>
      ))}
    </ul>
  );
}
