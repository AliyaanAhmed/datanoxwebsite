import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/chrome/header";
import { Footer } from "@/components/chrome/footer";
import { RevealScript } from "@/components/ui/reveal";
import { Analytics } from "@/components/chrome/analytics";
import { SITE_URL, site } from "@/content/site";
import { graph, organization, website } from "@/lib/schema";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFDFB",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Retired the Dataverse tagline in August 2026, then this line in turn,
    // because "partner" describes a status and not what anybody buys.
    default: `${site.name} | Enterprise Apps for the Microsoft Ecosystem`,
    template: `%s | ${site.name}`,
  },
  description: site.shortDefinition,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={interTight.variable}
    >
      <body>
        {/* Organization and WebSite ship once, sitewide, from typed builders.
            Nothing is inherited from a plugin, so the homepage cannot end up
            typed as an Article authored by a Person called admin. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: graph(organization(), website()) }}
        />
        {/* Without JavaScript every revealed element renders in place, so the
            page is fully readable rather than blank. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}
[data-spine-line]{transform:scaleY(1)!important}
[data-spine-node]{transform:scaleX(1)!important}
[data-spine-node]::before{opacity:1!important}
.reveal-mask > span > span{transform:none!important}
[data-converge] [data-node]{opacity:1!important;transform:none!important}
[data-converge] [data-stub],[data-converge] [data-drop],[data-converge] [data-mobile-rail]{transform:scaleY(1)!important}
[data-converge] [data-rail]{transform:scaleX(1)!important}
[data-converge] [data-rail]::after{opacity:1!important}`}</style>
        </noscript>
        <RevealScript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-flame focus:px-4 focus:py-2.5 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
