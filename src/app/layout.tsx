import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SiteHeader } from "@/components/SiteHeader";
import "./site.css";

// Share cards need an absolute address: set SITE_URL (https://your-domain) at build time once the site has a domain.
const site = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

export const metadata: Metadata = {
  metadataBase: site,
  title: "Amezruy: a timeline of Algerian history",
  description:
    "Fifty-three events from 2.4 million years of Algerian history, from the stone tools of Ain Boucherit to the Hirak of 2019, with dates, places and people.",
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    title: "Amezruy: a timeline of Algerian history",
    description: "From Numidian kings to the Hirak: the history of Algeria on one timeline, with a map and a quiz.",
    images: site ? ["/share.jpg"] : undefined,
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "service" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3efe6",
};

// The palette and type, exactly as the design kit's start.mjs printed them (Algeria's flag green as the one accent).
const palette = `:root {
  --p-bg: #f3efe6; --p-surface: #e7e0d1; --p-ink: #1d1a14; --p-muted: #5f584b;
  --p-accent: #006233; --p-accent-ink: #f3efe6; --p-action: #006233; --p-action-ink: #f3efe6;
  --p-inv-bg: #1d1a14; --p-inv-surface: #292620; --p-inv-ink: #f3efe6; --p-inv-muted: #9a968e;
  --p-inv-accent: #f3efe6; --p-inv-accent-ink: #1d1a14; --p-inv-action: #f3efe6; --p-inv-action-ink: #1d1a14;
  --font-display: "Newsreader", Georgia, serif;
  --font-text: "Hanken Grotesk", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.018em;
  --display-tracking-xl: -0.025em;
  --ly-scale: 1.06;
}`;

// Set before the first paint: the hero's words wait for motion.js (700ms at most), moments get their guard.
const enter = `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="arrow" data-motion suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..700&family=Hanken+Grotesk:wght@400..600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: palette }} />
        <script dangerouslySetInnerHTML={{ __html: enter }} />
      </head>
      <body suppressHydrationWarning>
        {/* type: service (an editorial history site, site-kind other: photographs, type, flat colour)
            deal: hero photo, nav nav-mega, close close-photo, footer footer-columns, rhythm dark-band, buttons arrow, mark ring
            moments: photo-chapters (#turning-points), word-highlight (#statement) */}
        <SiteHeader />
        {children}
        {/* The kit's scripts scan the DOM; they run after React has hydrated, so the two never fight. */}
        <Script src="/assets/system.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/motion/motion.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/layout/layout.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
