import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { site } from "@/data/site";
import { SmoothScroll } from "@/lib/lenis";
import { RevealBatch } from "@/lib/reveal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { Cursor } from "@/components/ui/Cursor";
import "./globals.css";

// Brand typeface (brand guidelines p.06): Montserrat for everything — 300/400/500/600/700.
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

// Link previews (WhatsApp, LinkedIn, X) need absolute image URLs on the domain actually serving
// the site. On Vercel this is the production domain (the custom domain once one is added).
const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : site.url;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: `${site.name} — ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["ERP", "SaaS", "supply chain software", "warehouse management", "logistics software", "CPG ERP", "inventory management"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f7f8",
  colorScheme: "dark",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/apple-icon.png`,
  foundingDate: "2019",
  email: "info@ez-solutions.co",
  telephone: "+1 424 321 6945",
  address: { "@type": "PostalAddress", streetAddress: "550 S Hill St", addressLocality: "Los Angeles", addressRegion: "CA", postalCode: "90013", addressCountry: "US" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll>
          <PageTransition>
            <RevealBatch />
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
          </PageTransition>
        </SmoothScroll>
        <Cursor />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
