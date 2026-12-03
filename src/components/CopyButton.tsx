"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard unavailable: leave the text selectable in the page */
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-left font-mono text-[0.8125rem] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
    >
      <span className="truncate">{text}</span>
      <span className="shrink-0 text-fg-subtle group-hover:text-fg" aria-live="polite">
        {done ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
        <span className="sr-only">{done ? "Copied" : label}</span>
      </span>
    </button>
  );
}
