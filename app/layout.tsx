import type { Metadata } from "next";
import { headers } from "next/headers";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import FooterEdgeMotion from "./FooterEdgeMotion";
import CookieConsent from "./components/CookieConsent";
import LanguageSuggestion from "./components/LanguageSuggestion";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Koom Home", url: "https://www.koomhome.be", logo: "https://www.koomhome.be/favicon.svg", contactPoint: { "@type": "ContactPoint", contactType: "customer service", availableLanguage: ["French", "English", "Dutch"] } },
    { "@type": "WebSite", name: "Koom Home", url: "https://www.koomhome.be", potentialAction: { "@type": "SearchAction", target: "https://www.koomhome.be/collections?q={search_term_string}", "query-input": "required name=search_term_string" } },
  ],
};

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export async function generateMetadata(): Promise<Metadata> {
  const incomingHeaders = await headers();
  const host = incomingHeaders.get("host") || "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const base = new URL(`${protocol}://${host}`);
  const title = "Koom Home — Le beau vous repose";
  const description = "Linge de maison, parures de lit, housses, plaids et essentiels durables pour un intérieur apaisant.";

  return {
    metadataBase: base,
    title,
    description,
    manifest: "/manifest.webmanifest",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: new URL("/og.png", base).toString(), width: 1658, height: 932, alt: "Koom Home — Le beau vous repose" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL("/og.png", base).toString()],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${serif.variable} ${sans.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <FooterEdgeMotion />
        {children}
        <CookieConsent />
        <LanguageSuggestion />
      </body>
    </html>
  );
}
