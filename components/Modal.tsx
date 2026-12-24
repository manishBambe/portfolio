"use client";

import { ReactNode, useEffect, useRef } from "react";

/** Native dialog: focus trapping and Escape come for free. */
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="modal m-auto max-h-[85dvh] w-[min(94vw,640px)] overflow-auto overscroll-contain rounded-3xl border border-line bg-surface p-0 text-left font-normal text-ink shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-line bg-surface/95 px-6 py-4 backdrop-blur">
        <p className="text-lg font-semibold">{title}</p>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted hover:text-ink">
          ✕
        </button>
      </div>
      <div className="p-6">{children}</div>
    </dialog>
  );
}
