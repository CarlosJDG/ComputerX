"use client";

import { useEffect, useState } from "react";
import { LEGAL_PAGES, type LegalId } from "@/lib/legal";

export function LegalLinks() {
  const [open, setOpen] = useState<LegalId | null>(null);
  const policy = LEGAL_PAGES.find((item) => item.id === open);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div>
      <p className="mb-3 font-medium text-white">Legal</p>
      <ul className="space-y-1">
        {LEGAL_PAGES.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setOpen(item.id)}
              className="py-1 text-left text-base text-cx-muted hover:text-cx-cyan"
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
      {policy ? (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4"
          role="presentation"
          onClick={() => setOpen(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-title"
            className="max-h-[80vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1224] p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="legal-title" className="font-display text-xl text-white">
              {policy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cx-muted">
              {policy.body}
            </p>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="mt-6 rounded-xl bg-cx-cyan px-4 py-2 text-sm font-semibold text-cx-bg"
            >
              Cerrar
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
