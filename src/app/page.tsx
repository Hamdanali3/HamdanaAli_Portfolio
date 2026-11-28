import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/chrome/SiteShell";
import { HeroSection } from "@/components/hero/HeroSection";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { ArchitectureBento } from "@/components/sections/ArchitectureBento";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { FieldNotesGallery } from "@/components/sections/FieldNotesGallery";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { EVENTS } from "@/content/events";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hamdan Ali — Full-Stack & AI Product Engineer",
  description:
    "Portfolio of Hamdan Ali: Full-Stack & AI Product Engineer building production web platforms, mobile software, and resilient APIs (Sentinel Chitral, GridPulse, UniSelection v2.0, Edge-IIoTset PP-PSFE). BS Software Engineering at Air University Islamabad.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: "Hamdan Ali — Full-Stack & AI Product Engineer",
    description:
      "Production web platforms, guardrailed AI copilots, Flutter mobile apps, and resilient cloud APIs built by Hamdan Ali.",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    type: "website",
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
      "Production web platforms, guardrailed AI copilots, Flutter mobile apps, and resilient cloud APIs built by Hamdan Ali.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Hamdan Ali — Full-Stack & AI Product Engineer",
      },
    ],
  },
};

export default function PortfolioPage() {
  return (
    <SiteShell activeRoute="/">
      <main id="main-content" className="flex-1">
        <HeroSection />
        <WorkShowcase />
        <ArchitectureBento />
        <JourneyTimeline />
        <FieldNotesGallery events={EVENTS} />
      </main>
      <ContactFooter />
    </SiteShell>
  );
}
