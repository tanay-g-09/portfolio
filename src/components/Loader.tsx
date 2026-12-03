"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const KEY = "tg-boot";
const MIN_VISIBLE_MS = 1100;

/**
 * First-visit "system initialising" sequence. Rules it follows:
 *  - The markup is rendered on the server, so it paints with the first frame and
 *    the page underneath is already real content (no hydration mismatch).
 *  - It only dismisses once the window has loaded and fonts are ready, and never
 *    adds time on a slow load; on a fast one it holds for a short minimum so it
 *    reads as intentional rather than flashing.
 *  - It is skipped on later visits in the session, under reduced motion, and a
 *    pure-CSS failsafe removes it even if JavaScript fails.
 *  - pointer-events are off, so it never blocks input.
 */
export function Loader() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.boot === "skip" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return; // CSS (html[data-boot=skip], reduced-motion) already hides it
    }
    let cancelled = false;
    const ready = Promise.all([
      document.readyState === "complete" ? Promise.resolve() : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true })),
      document.fonts?.ready ?? Promise.resolve(),
    ]);
    ready.then(() => {
      const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());
      setTimeout(() => {
        if (cancelled) return;
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {
          /* storage unavailable: the loader simply shows again next visit */
        }
        setOpen(false);
      }, wait);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          aria-hidden
          className="boot pointer-events-none fixed inset-0 z-[300] grid place-items-center bg-bg"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } }}
        >
          <motion.div className="flex flex-col items-center" exit={{ scale: 1.06, transition: { duration: 0.6 } }}>
            <svg viewBox="-120 -120 240 240" className="h-[min(62vw,19rem)] w-[min(62vw,19rem)]" fill="none">
              {[34, 62, 90, 112].map((r, i) => (
                <circle
                  key={r}
                  r={r}
                  stroke="rgb(252 250 248)"
                  strokeOpacity={0.28 - i * 0.04}
                  strokeWidth="0.6"
                  pathLength={1}
                  className="boot-ring"
                  style={{ animationDelay: `${i * 0.14}s` }}
                />
              ))}
              {/* signal paths from the core to four nodes */}
              {[0, 90, 180, 270].map((deg, i) => {
                const a = ((deg + 45) * Math.PI) / 180;
                const x = Math.cos(a) * 90;
                const y = Math.sin(a) * 90;
                return (
                  <g key={deg}>
                    <line x1="0" y1="0" x2={x} y2={y} stroke="rgb(228 200 143)" strokeOpacity="0.55" strokeWidth="0.7" strokeDasharray="2 5" className="boot-signal" style={{ animationDelay: `${0.5 + i * 0.12}s` }} />
                    <circle cx={x} cy={y} r="2.2" fill="rgb(228 200 143)" className="boot-node" style={{ animationDelay: `${0.8 + i * 0.12}s` }} />
                  </g>
                );
              })}
              <g className="boot-sweep">
                <path d="M0 0 L112 0 A112 112 0 0 0 98.3 -53.7 Z" fill="url(#sweep)" />
                <line x1="0" y1="0" x2="112" y2="0" stroke="rgb(228 200 143)" strokeWidth="0.8" strokeOpacity="0.8" />
              </g>
              <defs>
                <linearGradient id="sweep" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0" stopColor="rgb(228 200 143)" stopOpacity="0.0" />
                  <stop offset="1" stopColor="rgb(228 200 143)" stopOpacity="0.28" />
                </linearGradient>
              </defs>
              <circle r="4" fill="rgb(228 200 143)" className="boot-core" />
              <circle r="9" stroke="rgb(228 200 143)" strokeOpacity="0.5" strokeWidth="0.6" className="boot-core-ring" />
            </svg>
            <p className="display mt-6 text-[clamp(1.75rem,6vw,2.75rem)] boot-name">Tanay Gutta</p>
            <p className="label mt-3 font-mono text-fg-subtle boot-status" data-a="Initialising systems" data-b="Systems online" />
            <div className="mt-5 h-px w-40 overflow-hidden bg-line">
              <div className="boot-progress h-full w-full origin-left bg-accent" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
