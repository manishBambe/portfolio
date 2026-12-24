"use client";

import { useState } from "react";
import { site } from "@/lib/content";

export function CopyEmail() {
  const [status, setStatus] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Copied ✓");
    } catch {
      setStatus("Copy failed");
    }
    setTimeout(() => setStatus("Copy email"), 2000);
  }
  return (
    <button type="button" onClick={copy} className="rounded-xl border border-line px-5 py-3 text-sm font-semibold hover:border-accent2/50">
      <span aria-live="polite">{status}</span>
    </button>
  );
}
