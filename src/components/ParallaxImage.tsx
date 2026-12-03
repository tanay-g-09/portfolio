"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Image that drifts a few percent against the scroll inside a clipped frame.
 * Only used on a handful of large images; a single useScroll per instance and
 * a compositor-only transform. Static for reduced motion.
 */
export function ParallaxImage({
  src,
  alt,
  sizes,
  priority,
  className,
  range = 5,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  range?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${range}%`, `${range}%`]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div className="absolute" style={{ y: reduce ? 0 : y, inset: `-${range + 1}% 0` }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
