"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Card with a soft light that follows the pointer. Writes two CSS variables
 * straight to the element (no React state), throttled to animation frames.
 * Touch and reduced-motion users simply see the static card.
 */
export function SpotlightCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const raf = useRef(0);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    const { clientX, clientY } = e;
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - r.left}px`);
      el.style.setProperty("--my", `${clientY - r.top}px`);
    });
  };
  return (
    <Tag ref={ref as never} onPointerMove={onMove} className={cn("spot", className)}>
      {children}
    </Tag>
  );
}
