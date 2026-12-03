"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Precision cursor: a small dot that tracks the pointer exactly and a thin ring
 * that trails it. Pointer position and state changes go through motion values and
 * direct DOM writes, so moving the mouse never re-renders React.
 *
 * It only activates for a fine, hovering pointer without reduced-motion, and it
 * never intercepts events (pointer-events: none), so clicks and text selection
 * behave natively. Opt an element in to the larger "card" state with
 * `data-cursor="card"` and an optional `data-cursor-label="View"`.
 */
const INTERACTIVE = "a[href], button, summary, [role='button'], label[for], [data-cursor]";
const NATIVE = "input, textarea, select, [contenteditable='true']";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const labelRef = useRef<HTMLSpanElement>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 });
  const ringScale = useSpring(1, { stiffness: 320, damping: 26 });
  const dotScale = useSpring(1, { stiffness: 500, damping: 30 });
  const opacity = useMotionValue(0);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduce.matches);
    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const setState = (el: Element | null) => {
      const label = labelRef.current;
      const native = el?.closest(NATIVE);
      root.classList.toggle("cursor-native", !!native);
      const target = el?.closest(INTERACTIVE) as HTMLElement | null;
      const kind = native ? "native" : target?.dataset.cursor ?? (target ? "link" : "idle");
      if (label) label.textContent = kind === "card" ? target?.dataset.cursorLabel ?? "View" : "";
      ringScale.set(kind === "card" ? 3.1 : kind === "link" ? 1.7 : 1);
      dotScale.set(kind === "card" ? 0 : kind === "link" ? 0.5 : 1);
      opacity.set(kind === "native" ? 0 : 1);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      opacity.set(1);
      setState(e.target as Element);
    };
    const onDown = () => ringScale.set(ringScale.get() * 0.82);
    const onUp = (e: PointerEvent) => setState(document.elementFromPoint(e.clientX, e.clientY));
    const onLeave = () => opacity.set(0);
    const onTouch = (e: PointerEvent) => e.pointerType === "touch" && setEnabled(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerdown", onTouch, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("has-cursor", "cursor-native");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerdown", onTouch);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y, ringScale, dotScale, opacity]);

  if (!enabled) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200]">
      <motion.div className="absolute left-0 top-0" style={{ x, y, opacity }}>
        <motion.span
          className="absolute -left-[3px] -top-[3px] block h-[6px] w-[6px] rounded-full bg-fg"
          style={{ scale: dotScale }}
        />
      </motion.div>
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry, opacity }}>
        <motion.span
          className="absolute -left-[18px] -top-[18px] grid h-9 w-9 place-items-center rounded-full border border-fg/70"
          style={{ scale: ringScale }}
        >
          {/* Label is counter-scaled via CSS so text stays legible while the ring grows. */}
          <span ref={labelRef} className="cursor-label label text-[0.2rem] text-fg" />
        </motion.span>
      </motion.div>
    </div>
  );
}
