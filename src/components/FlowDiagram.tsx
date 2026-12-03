"use client";

import { useState } from "react";
import type { FlowStep } from "@/content/projects";
import { cn } from "@/lib/cn";

/**
 * Interactive architecture diagram. Steps are real buttons (keyboard and
 * screen-reader friendly); selecting one reveals what that stage does.
 * The connector animates only when motion is allowed (see globals.css).
 */
export function FlowDiagram({ steps, caption }: { steps: FlowStep[]; caption: string }) {
  const [i, setI] = useState(0);
  const cur = steps[i];
  return (
    <figure>
      <div role="group" aria-label="Architecture stages" className="relative">
        <svg aria-hidden className="absolute left-[1.35rem] top-6 hidden h-[calc(100%-3rem)] w-px max-md:block" preserveAspectRatio="none">
          <line x1="0.5" y1="0" x2="0.5" y2="100%" stroke="var(--color-line-strong)" className="flow-line" />
        </svg>
        <ol className="grid gap-2 md:grid-cols-4 lg:grid-cols-8 md:gap-0">
          {steps.map((s, n) => (
            <li key={s.title} className="relative">
              {n < steps.length - 1 && (
                <svg aria-hidden className="absolute right-0 top-[1.55rem] z-0 hidden h-px w-1/2 translate-x-1/2 lg:block" preserveAspectRatio="none">
                  <line x1="0" y1="0.5" x2="100%" y2="0.5" stroke="var(--color-line-strong)" className="flow-line" />
                </svg>
              )}
              <button
                type="button"
                onClick={() => setI(n)}
                aria-pressed={i === n}
                className={cn(
                  "relative z-10 flex w-full items-center gap-4 rounded-lg p-2 text-left transition-colors md:flex-col md:items-start md:gap-3 md:p-3",
                  i === n ? "text-fg" : "text-fg-subtle hover:text-fg",
                )}
              >
                <span
                  className={cn(
                    "grid h-[2.1rem] w-[2.1rem] shrink-0 place-items-center rounded-full border text-[0.75rem] font-medium tabular-nums transition-colors duration-300",
                    i === n ? "border-accent bg-accent text-bg" : "border-line-strong bg-bg",
                  )}
                >
                  {n + 1}
                </span>
                <span className="label leading-tight">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="card mt-6 min-h-[7.5rem] p-5 sm:p-6" aria-live="polite">
        <p className="label text-accent">0{i + 1} / {cur.title}</p>
        <p className="mt-3 max-w-3xl text-fg-muted">{cur.detail}</p>
      </div>
      <figcaption className="label mt-4 text-fg-subtle">{caption}</figcaption>
    </figure>
  );
}
