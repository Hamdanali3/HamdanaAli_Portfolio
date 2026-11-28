import type { Metadata } from "next";
import {
  Inter,
  Instrument_Serif,
  JetBrains_Mono,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildSiteGraphJsonLd,
} from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  variable: "--font-noto-urdu",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Hamdan Ali — Full-Stack & AI Product Engineer",
  description:
    "Portfolio of Hamdan Ali: Full-Stack & AI Product Engineer building production web platforms, mobile software, and resilient APIs (Sentinel Chitral, GridPulse, UniSelection v2.0, Edge-IIoTset PP-PSFE).",
  keywords: [
    "Hamdan Ali",
    "Full-Stack Engineer",
    "AI Product Engineer",
    "Software Engineer",
    "Next.js",
    "TypeScript",
    "Laravel 12",
    "Flutter",
    "Sentinel Chitral",
    "GridPulse",
    "UniSelection",
    "Air University Islamabad",
  ],
  authors: [{ name: "Hamdan Ali", url: "https://github.com/Hamdanali3" }],
  creator: "Hamdan Ali",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon",
  },
  openGraph: {
    title: "Hamdan Ali — Full-Stack & AI Product Engineer",
    description:
      "Production web platforms, AI copilots, Flutter mobile software, and resilient cloud APIs built by Hamdan Ali.",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Hamdan Ali — Full-Stack & AI Product Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamdan Ali — Full-Stack & AI Product Engineer",
    description:
      "Production web platforms, AI copilots, Flutter mobile software, and resilient cloud APIs built by Hamdan Ali.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Hamdan Ali — Full-Stack & AI Product Engineer",
      },
    ],
  },
};

const initHeadScript = `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;}}catch(e){}`;

const siteGraphJsonLd = buildSiteGraphJsonLd();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${notoNastaliqUrdu.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: initHeadScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col relative bg-canvas text-ink selection:bg-signal-fill selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-ink focus:text-canvas focus:font-mono focus:text-xs"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
