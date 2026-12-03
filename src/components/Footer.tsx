import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="label text-fg-subtle">© {new Date().getFullYear()} {site.name}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/projects" className="label hover:text-accent">Projects</Link>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="label hover:text-accent">GitHub</a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="label hover:text-accent">LinkedIn</a>
          <a href={site.resumeHref} download className="label hover:text-accent">Résumé</a>
        </nav>
      </div>
    </footer>
  );
}
