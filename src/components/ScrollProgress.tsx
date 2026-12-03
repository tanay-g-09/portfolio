"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin reading-progress hairline under the nav. One transform, no scroll listener of our own. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}
