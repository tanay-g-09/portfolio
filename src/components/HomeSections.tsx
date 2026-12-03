import Link from "next/link";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { toolkit } from "@/content/toolkit";
import { credentialGroups } from "@/content/credentials";
import { education, experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { ArrowLink } from "./ArrowLink";
import { CopyButton } from "./CopyButton";
import { Lines } from "./Lines";
import { FeaturedProject, ProjectTile } from "./ProjectCards";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const sectionCls = "wrap py-[var(--spacing-section)]";

export function ProjectsSection() {
  const [featured, ...rest] = projects;
  return (
    <section id="projects" className={sectionCls} aria-labelledby="projects-h">
      <h2 id="projects-h" className="sr-only">Selected projects</h2>
      <SectionHead eyebrow="01 / Selected work" lines={["Selected projects"]} />
      <FeaturedProject p={featured} />
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6">
        {rest.map((p, i) => (
          <ProjectTile key={p.slug} p={p} index={i} />
        ))}
      </div>
      <Reveal className="mt-14">
        <ArrowLink href="/projects" className="min-w-[16rem]">All projects</ArrowLink>
      </Reveal>
    </section>
  );
}

export function ToolkitSection() {
  return (
    <section id="toolkit" className="border-t border-line" aria-labelledby="toolkit-h">
      <div className={sectionCls}>
        <h2 id="toolkit-h" className="sr-only">Technical toolkit</h2>
        <SectionHead eyebrow="03 / Technical toolkit" lines={["Tools I build with"]} />
        <dl className="max-w-5xl border-t border-line">
          {toolkit.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-10">
              <dt className="label text-fg-subtle">{g.title}</dt>
              <dd>
                <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 uppercase text-fg">
                  {g.items.map((t, j) => (
                    <li key={t} className="flex items-center gap-3">
                      {t}
                      {j < g.items.length - 1 && <span aria-hidden className="text-fg-subtle">·</span>}
                    </li>
                  ))}
                </ul>
                {g.note && <p className="mt-2 text-sm text-fg-subtle">{g.note}</p>}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Timeline({ title, items }: { title: string; items: typeof experience }) {
  return (
    <div>
      <h3 className="label mb-6 text-fg-subtle">{title}</h3>
      <ul className="flex flex-col gap-10">
        {items.map((e) => (
          <Reveal as="li" key={e.title} className="grid gap-3 border-t border-line pt-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <p className="label text-fg-subtle">{e.period}{e.location ? ` · ${e.location}` : ""}</p>
            <div>
              <h4 className="display text-h3">{e.title}</h4>
              <p className="label mt-2 text-fg-muted">{e.org}</p>
              {e.points && (
                <ul className="mt-5 flex max-w-2xl flex-col gap-3 text-fg-muted">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line" aria-labelledby="exp-h">
      <div className={sectionCls}>
        <h2 id="exp-h" className="sr-only">Experience and education</h2>
        <SectionHead eyebrow="02 / Background" lines={["Experience", "& education"]} />
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          <Timeline title="Experience" items={experience} />
          <Timeline title="Education" items={education} />
        </div>
      </div>
    </section>
  );
}

export function CredentialsSection() {
  const pro = credentialGroups.find((g) => g.id === "professional")!;
  const order = ["coursework", "hackathons", "simulations"];
  const rest = order.map((id) => credentialGroups.find((g) => g.id === id)!);
  return (
    <section id="credentials" className="border-t border-line" aria-labelledby="cred-h">
      <div className={sectionCls}>
        <h2 id="cred-h" className="sr-only">Selected credentials</h2>
        <SectionHead
          eyebrow="04 / Credentials"
          lines={["Selected credentials"]}
          intro="Grouped by what they are: a professional certification is not the same thing as a job simulation, and I’d rather you could tell at a glance."
        />
        <Reveal className="card mb-6 grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="label text-accent">{pro.title}</p>
            <h3 className="display mt-4 text-h3">{pro.items[0].title}</h3>
            <p className="mt-3 text-fg-muted">{pro.items[0].issuer} · {pro.items[0].date}</p>
          </div>
          <p className="label text-fg-subtle">{pro.items[0].detail}</p>
        </Reveal>
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {rest.map((g) => (
            <Reveal key={g.id} className={g.id === "simulations" ? "md:col-span-2" : ""}>
              <h3 className="label mb-2 text-fg-subtle">{g.title}</h3>
              <ul className={g.id === "simulations" ? "grid gap-x-12 md:grid-cols-2" : ""}>
                {g.items.map((c) => (
                  <li key={c.title} className="border-t border-line py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="uppercase text-fg">{c.title}</p>
                      {c.date && <p className="label shrink-0 text-fg-subtle">{c.date}</p>}
                    </div>
                    <p className="mt-1 text-sm text-fg-muted">
                      {c.issuer}{c.detail ? ` · ${c.detail}` : ""}
                      {c.verifyUrl && (
                        <>
                          {" · "}
                          <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">
                            Verify<span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PresenceSection() {
  const items = [
    { label: "GitHub", sub: "Source for every project on this site", href: site.links.github, Icon: Github },
    { label: "LinkedIn", sub: "Background and contact", href: site.links.linkedin, Icon: Linkedin },
  ];
  return (
    <section id="presence" className="border-t border-line" aria-labelledby="pres-h">
      <div className={sectionCls}>
        <h2 id="pres-h" className="sr-only">Professional presence</h2>
        <SectionHead eyebrow="05 / Professional presence" lines={["Find me online"]} />
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map(({ label, sub, href, Icon }, i) => (
            <Reveal as="li" key={label} delay={i * 0.08}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="card card-hover group flex items-center justify-between gap-6 p-6">
                <span className="flex items-center gap-5">
                  <Icon size={26} className="text-fg-muted transition-colors group-hover:text-accent" />
                  <span>
                    <span className="display block text-h3">{label}</span>
                    <span className="label text-fg-subtle">{sub}</span>
                  </span>
                </span>
                <span className="label hidden text-fg-subtle group-hover:text-fg sm:block">Open ↗<span className="sr-only"> (opens in a new tab)</span></span>
              </a>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10">
          <ArrowLink href={site.resumeHref} download className="min-w-[16rem]">Download résumé (PDF)</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-line" aria-labelledby="contact-h">
      <div className="wrap flex flex-col items-center gap-10 py-[var(--spacing-section)] text-center">
        <p className="label text-fg-muted">Contact</p>
        <Lines lines={["Have an interesting problem?", "Let’s build something."]} className="display text-[clamp(2.25rem,1rem+5.4vw,5.5rem)]" />
        <Reveal className="flex flex-col items-center gap-6">
          <ArrowLink href={site.links.linkedin} external className="min-w-[18rem]">Connect on LinkedIn</ArrowLink>
          <span className="flex items-center gap-3 text-fg-subtle">
            <Mail size={16} aria-hidden />
            <CopyButton text={site.email} label="Copy email address" />
          </span>
          <Link href="/projects" className="label text-fg-subtle underline-offset-4 hover:text-fg hover:underline">Browse the projects first</Link>
        </Reveal>
        <h2 id="contact-h" className="sr-only">Contact</h2>
      </div>
    </section>
  );
}
