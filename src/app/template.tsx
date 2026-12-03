"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Route transition. A template re-mounts on every navigation, so each page
 * eases in. Content is never hidden from assistive tech and the effect is
 * skipped entirely when the user prefers reduced motion.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
