"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Headline whose lines rise out of a mask, staggered.
 * `lines` are explicit so the break points are art-directed, not left to wrapping.
 */
export function Lines({
  lines,
  as: Tag = "h2",
  className,
  immediate,
}: {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <Tag className={className}>
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden className="block">
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span
              className="block"
              initial={reduce ? false : { y: "105%" }}
              {...(immediate ? { animate: { y: 0 } } : { whileInView: { y: 0 }, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
              transition={{ duration: 1, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
