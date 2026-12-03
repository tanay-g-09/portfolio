import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { Loader } from "@/components/Loader";
import { RouteShell } from "@/components/RouteShell";
import { ScrollProgress } from "@/components/ScrollProgress";
import { site } from "@/content/site";

const gambarino = localFont({
  src: [{ path: "../../public/fonts/Gambarino-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--font-gambarino",
  display: "swap",
});
const switzer = localFont({
  src: [
    { path: "../../public/fonts/Switzer-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Switzer-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

const title = `${site.name} | Software Engineering & Applied AI`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.links.github }],
  openGraph: {
    type: "website",
    title,
    description: site.description,
    siteName: site.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name} portfolio` }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/og.jpg"] },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = { themeColor: "#0f0f0f", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Software engineering student",
  url: site.url,
  sameAs: [site.links.github, site.links.linkedin],
  alumniOf: "Geethanjali College of Engineering and Technology",
};

const BOOT = `try{if(sessionStorage.getItem("tg-boot"))document.documentElement.dataset.boot="skip"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gambarino.variable} ${switzer.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: skip the loader if it already played this session. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <Loader />
        <ScrollProgress />
        <Cursor />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main"><RouteShell>{children}</RouteShell></main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
