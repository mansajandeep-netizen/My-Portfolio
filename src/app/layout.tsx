import type { Metadata, Viewport } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { site } from "@/content/site";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body", display: "swap" });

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
  themeColor: "#ffffff",
  colorScheme: "light",
};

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
      image: `${site.url}/images/me/profile.webp`,
      description: site.description,
      address: { "@type": "PostalAddress", addressLocality: "Grande Prairie", addressRegion: "AB", addressCountry: "CA" },
      affiliation: { "@type": "CollegeOrUniversity", name: "Northwestern Polytechnic" },
      worksFor: { "@id": `${site.rockyTech.url}/#organization` },
      knowsAbout: ["Web development", "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Booking systems", "Cloudflare Workers"],
      sameAs: [site.github, ...(site.linkedin ? [site.linkedin] : [])],
    },
    {
      "@type": "Organization",
      "@id": `${site.rockyTech.url}/#organization`,
      name: site.rockyTech.name,
      url: site.rockyTech.url,
      email: site.rockyTech.email,
      founder: { "@id": `${site.url}/#person` },
      areaServed: "Grande Prairie, Alberta",
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`}>
      <head>
        <noscript
          dangerouslySetInnerHTML={{
            __html: "<style>[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}[data-mark]{background-size:100% 100%!important}</style>",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[90] -translate-y-24 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
