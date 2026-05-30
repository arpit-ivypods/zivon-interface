import type { Metadata, Viewport } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";

/**
 * Display / headings — Geist (variable) → --font-geist.
 * Body / UI — Inter (variable) → --font-inter.
 * (globals.css maps these into --font-display / --font-body with fallbacks.)
 *
 * Fonts load via next/font/google: zero layout shift, subset, self-hosted at
 * build time — no woff2 files to manage.
 */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chief of Staff · SpeakX Founder's Office",
  description:
    "Role & Responsibilities for the Chief of Staff in the SpeakX Founder's Office — building central intelligence on Zivon, partnering on international GTM expansion, and owning Referrals & Winback.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#07080d",
  width: "device-width",
  initialScale: 1,
};

/**
 * Set the `js` class on <html> synchronously, before first paint. The reveal
 * system only hides content when this class is present — so if JS is disabled
 * the page renders fully visible (readable), and when JS runs there is no
 * flash-of-hidden because the hidden state IS the entrance start.
 */
const jsFlag = `document.documentElement.classList.add('js')`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <div className="bg-field" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
