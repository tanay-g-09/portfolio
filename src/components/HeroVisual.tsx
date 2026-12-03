"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const RINGS = Array.from({ length: 13 }, (_, i) => 26 + i * 14.5);
const TICKS = Array.from({ length: 120 }, (_, i) => i);

/**
 * Signature visual: a machined disc drawn in SVG, echoing the CryptoNex cover.
 * Pure SVG + CSS (no WebGL), so it costs a few KB, works on mobile and falls
 * back to a still image under prefers-reduced-motion. Decorative only.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(py, { stiffness: 60, damping: 18 });
  const ry = useSpring(px, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover)").matches) return;
    const on = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * 10);
      py.set((e.clientY / window.innerHeight - 0.5) * -8);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [reduce, px, py]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-[-30vw] top-[-2%] w-[min(150vw,60rem)] opacity-[0.75] sm:right-[-8vw] sm:top-[6%] sm:opacity-80 lg:right-[-4vw] lg:top-[4%]"
      style={{ perspective: 1400, maskImage: "radial-gradient(closest-side, #000 55%, transparent 100%)" }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry }}>
        <div style={{ transform: "rotateX(62deg) rotateZ(-18deg)" }}>
          <svg
            viewBox="-210 -210 420 420"
            className={reduce ? "" : "animate-[spin-slow_200s_linear_infinite]"}
            fill="none"
            stroke="currentColor"
          >
            <g className="text-fg" strokeWidth="0.5">
              {RINGS.map((r, i) => (
                <circle key={r} r={r} strokeOpacity={0.16 + (i % 3 === 0 ? 0.2 : 0)} />
              ))}
              {TICKS.map((i) => {
                const a = (i / TICKS.length) * Math.PI * 2;
                const long = i % 10 === 0;
                const r1 = 196;
                const r2 = long ? 206 : 201;
                return (
                  <line
                    key={i}
                    x1={Math.cos(a) * r1}
                    y1={Math.sin(a) * r1}
                    x2={Math.cos(a) * r2}
                    y2={Math.sin(a) * r2}
                    strokeOpacity={long ? 0.55 : 0.28}
                  />
                );
              })}
            </g>
            <circle r="9" className="text-fg" strokeWidth="0.75" strokeOpacity="0.5" />
            <circle cx="0" cy="-113.5" r="2.6" className="fill-accent text-accent" stroke="none" />
            <circle cx="0" cy="-113.5" r="7" className="text-accent" strokeWidth="0.5" strokeOpacity="0.6" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
