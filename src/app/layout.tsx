import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Intro } from "@/components/layout/Intro";
import { Providers } from "@/components/layout/Providers";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { site } from "@/content/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Mansajandeep Singh",
    "software developer",
    "full-stack developer",
    "web developer Grande Prairie",
    "Rocky Tech",
    "booking systems",
    "admin dashboards",
    "Next.js developer",
    "Alberta web development",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_CA",
    firstName: "Mansajandeep",
    lastName: "Singh",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: software developer and founder of Rocky Tech` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.png"],
  },
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070b15" },
    { media: "(prefers-color-scheme: light)", color: "#f7f4ec" },
  ],
  colorScheme: "dark light",
};

/**
 * Runs before first paint: applies the saved (or system) theme so there's no flash, and turns on
 * the intro curtain only for the first page view of a session, never with reduced motion.
 */
const bootScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('intro-seen')){d.classList.add('intro');sessionStorage.setItem('intro-seen','1')}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-CA",
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: site.title,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      email: `mailto:${site.email}`,
      jobTitle: "Software Developer",
      description: site.description,
      address: { "@type": "PostalAddress", addressLocality: "Grande Prairie", addressRegion: "AB", addressCountry: "CA" },
      affiliation: { "@type": "CollegeOrUniversity", name: "Northwestern Polytechnic" },
      worksFor: [{ "@id": `${site.rockyTech.url}/#organization` }, { "@type": "Organization", name: "Elevate GP" }],
      knowsAbout: ["Web development", "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Booking systems", "Cloudflare Workers"],
      sameAs: [site.github, ...(site.linkedin ? [site.linkedin] : [])],
    },
    {
      "@type": "Organization",
      "@id": `${site.rockyTech.url}/#organization`,
      name: site.rockyTech.name,
      url: site.rockyTech.url,
      email: site.rockyTech.email,
      foundingDate: String(site.rockyTech.founded),
      founder: { "@id": `${site.url}/#person` },
      areaServed: "Grande Prairie, Alberta",
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-CA"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript dangerouslySetInnerHTML={{ __html: "<style>[data-reveal]{opacity:1!important;transform:none!important}</style>" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[90] -translate-y-24 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Intro />
        <Providers>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
