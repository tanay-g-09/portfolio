"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/cn";

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    if (!enabled) return;
    const els = nav.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
        else if (window.scrollY < 200) setActive("");
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.6, 1] },
    );
    els.forEach((e) => io.observe(e));
    const onTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [enabled]);
  return enabled ? active : "";
}

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date()));
    f();
    const id = setInterval(f, 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="label tabular-nums text-fg-subtle" suppressHydrationWarning>
      UTC+5:30{t && <span className="hidden xl:inline"> · {t} IST</span>}
    </span>
  );
}

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation (adjusting state during render is the sanctioned pattern here).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const btn = menuBtn.current;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open]);

  const isActive = (id: string) => (id === "projects" && pathname.startsWith("/projects")) || active === id;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300",
          scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent",
        )}
      >
        <div className="wrap flex h-14 items-center justify-between gap-6">
          <Link href="/" className="display text-[1.375rem] leading-none tracking-[-0.04em]" aria-label={`${site.name}, home`}>
            {site.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <Link
                key={n.id}
                href={n.id === "projects" && !isHome ? "/projects" : `/#${n.id}`}
                aria-current={isActive(n.id) ? "true" : undefined}
                className={cn(
                  "label relative py-1 transition-colors hover:text-fg",
                  isActive(n.id) ? "text-fg" : "text-fg-subtle",
                )}
              >
                {n.label}
                {isActive(n.id) && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                    transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <span className="hidden lg:block"><Clock /></span>
            <button
              ref={menuBtn}
              type="button"
              className="label md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-bg"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="wrap flex h-14 items-center justify-between">
              <span className="display text-[1.375rem]">{site.name}</span>
              <button ref={closeBtn} type="button" onClick={() => setOpen(false)} className="label inline-flex items-center gap-2">
                Close <X size={16} aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center gap-2">
              {nav.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={n.id === "projects" ? "/projects" : `/#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline gap-4 border-b border-line py-3 text-[clamp(2.25rem,10vw,3.5rem)]"
                  >
                    <span className="label text-fg-subtle">0{i + 1}</span>
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="wrap flex items-center justify-between pb-8">
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="label">GitHub</a>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="label">LinkedIn</a>
              <Clock />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
