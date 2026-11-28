import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/chrome/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Selected Work & Archive — Hamdan Ali",
  description:
    "Explore flagship production platforms and archived engineering case studies by Hamdan Ali: Sentinel Chitral, GridPulse, UniSelection v2.0, Edge-IIoTset PP-PSFE, TaskFlow, and CRM Suite.",
  alternates: {
    canonical: absoluteUrl("/work"),
  },
  openGraph: {
    title: "Selected Work & Archive — Hamdan Ali",
    description:
      "Shipped full-stack web platforms, Flutter mobile apps, and AI engineering case studies with interactive previews.",
    url: absoluteUrl("/work"),
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Selected Work & Archive by Hamdan Ali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work & Archive — Hamdan Ali",
    description:
      "Shipped full-stack web platforms, Flutter mobile apps, and AI engineering case studies with interactive previews.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Selected Work & Archive by Hamdan Ali",
      },
    ],
  },
};

export default function WorkPage() {
  return (
    <SiteShell activeRoute="/work">
      <main id="main-content" className="flex-1">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]}
        />

        <header className="mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-2">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
            Selected Work &amp; Archive
          </p>
          <h1 className="mt-2.5 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold tracking-[-0.038em] leading-[1.06] text-ink">
            Production systems &amp; engineering case studies
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ink-secondary">
            Explore live cloud deployments, interactive architecture demos,
            cross-platform mobile software, and applied machine learning
            research.
          </p>
        </header>

        <WorkShowcase hideHeader showAdditionalLabs />
      </main>
      <ContactFooter hideContactSection />
    </SiteShell>
  );
}
