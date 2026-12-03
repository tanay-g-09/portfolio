"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";

/**
 * Coordinates the *exit* half of route transitions (the enter half lives in
 * app/template.tsx). On an internal link click we fade the page out for ~200ms,
 * then call router.push. Browser back/forward are untouched and simply play the
 * enter animation. Skipped for modified clicks, new tabs, downloads, same-page
 * hashes and reduced motion, and a timeout restores the page if navigation stalls.
 */
export function RouteShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const controls = useAnimationControls();
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    controls.set({ opacity: 1, y: 0 });
  }, [pathname, controls]);

  useEffect(() => {
    if (reduce) return;
    let busy = false;
    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const samePath = url.pathname === location.pathname;
      if (samePath && (url.hash || url.search === location.search)) return; // native anchor scroll
      if (busy) return;
      e.preventDefault();
      busy = true;
      const safety = setTimeout(() => {
        controls.set({ opacity: 1, y: 0 });
        busy = false;
      }, 2500);
      await controls.start({ opacity: 0, y: -10, transition: { duration: 0.22, ease: [0.65, 0, 0.35, 1] } });
      router.push(url.pathname + url.search + url.hash);
      // pathname change resets the shell and clears `busy` via the effect below
      const clear = () => {
        clearTimeout(safety);
        busy = false;
      };
      setTimeout(clear, 600);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, controls, reduce]);

  return (
    <motion.div animate={controls} initial={false}>
      {children}
    </motion.div>
  );
}
