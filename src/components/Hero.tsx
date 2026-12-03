import { site } from "@/content/site";
import { ArrowLink } from "./ArrowLink";
import { HeroVisual } from "./HeroVisual";
import { Lines } from "./Lines";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-32 sm:pb-20">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse 70% 60% at 78% 30%, rgb(236 232 223 / 0.07), transparent 70%)" }}
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-bg to-transparent" />
      <HeroVisual />
      <div className="wrap relative">
        <Reveal y={10}>
          <p className="label mb-6 text-fg-muted">{site.role}</p>
        </Reveal>
        <Lines as="h1" immediate lines={[site.name]} className="display text-display" />
        <Lines
          immediate
          lines={["Building intelligent", "systems for", "real problems."]}
          className="display mt-3 text-[clamp(2.5rem,1rem+6vw,5.75rem)] text-fg"
        />
        <Reveal delay={0.35} className="mt-8 max-w-xl">
          <p className="text-lead uppercase leading-snug text-fg-muted">{site.intro}</p>
        </Reveal>
        <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-x-4 gap-y-4">
          <ArrowLink href="/#projects" className="min-w-[13rem]">Explore projects</ArrowLink>
          <ArrowLink href={site.links.github} external>GitHub</ArrowLink>
          <ArrowLink href={site.links.linkedin} external>LinkedIn</ArrowLink>
          <ArrowLink href={site.resumeHref} download>Résumé</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
