import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  download?: boolean;
  className?: string;
};

/** The template's underlined CTA: label left, arrow right, arrow nudges on hover. */
export function ArrowLink({ href, children, external, download, className }: Props) {
  const Icon = download ? Download : external ? ArrowUpRight : ArrowRight;
  const icon = <Icon size={18} aria-hidden strokeWidth={1.75} />;
  if (external || download) {
    return (
      <a
        href={href}
        className={cn("cta", className)}
        {...(download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
        {icon}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cn("cta", className)}>
      {children}
      {icon}
    </Link>
  );
}
