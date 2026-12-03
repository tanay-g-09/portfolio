import { Lines } from "./Lines";
import { Reveal } from "./Reveal";

export function SectionHead({ eyebrow, lines, intro }: { eyebrow: string; lines: string[]; intro?: string }) {
  return (
    <div className="mb-12 sm:mb-16">
      <Reveal y={8}>
        <p className="label mb-6 text-fg-muted">{eyebrow}</p>
      </Reveal>
      <Lines lines={lines} className="display text-h2" />
      {intro && (
        <Reveal delay={0.15} className="mt-6 max-w-xl">
          <p className="text-fg-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
