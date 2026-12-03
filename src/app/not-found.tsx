import { ArrowLink } from "@/components/ArrowLink";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center gap-8 pt-24">
      <p className="label text-fg-subtle">404 / Page not found</p>
      <h1 className="display text-h1">This page doesn’t exist.</h1>
      <p className="max-w-md text-fg-muted">The link may be old, or the address mistyped. The work is easy to find from the start.</p>
      <div className="flex flex-wrap gap-6">
        <ArrowLink href="/">Back home</ArrowLink>
        <ArrowLink href="/projects">All projects</ArrowLink>
      </div>
    </section>
  );
}
