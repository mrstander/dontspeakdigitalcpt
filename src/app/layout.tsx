import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = { metadataBase: new URL(site.url), title: site.name, description: site.description };
export const viewport: Viewport = { themeColor: "#0c0b0a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-ink">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": `${site.url}/#business`,
            name: site.name,
            url: site.url,
            logo: `${site.url}/images/dsd.png`,
            image: `${site.url}/opengraph-image`,
            description: site.description,
            email: site.email,
            telephone: site.phoneHref.replace("tel:", ""),
            areaServed: { "@type": "Country", name: "South Africa" },
            founder: { "@type": "Person", name: site.founder },
          }}
        />
      </body>
    </html>
  );
}
