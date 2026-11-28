import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/chrome/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FieldNotesGallery } from "@/components/sections/FieldNotesGallery";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { EVENTS } from "@/content/events";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events & Hackathons — Hamdan Ali",
  description:
    "Explore Hamdan Ali's archive of developer hackathons, technical webinars, and tech conferences.",
  alternates: {
    canonical: absoluteUrl("/field-notes"),
  },
  openGraph: {
    title: "Events & Hackathons — Hamdan Ali",
    description:
      "Highlights, photography, and talk sessions from developer hackathons, technical webinars, and tech conferences.",
    url: absoluteUrl("/field-notes"),
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Events & Hackathons by Hamdan Ali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Events & Hackathons — Hamdan Ali",
    description:
      "Highlights, photography, and talk sessions from developer hackathons, technical webinars, and tech conferences.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Events & Hackathons by Hamdan Ali",
      },
    ],
  },
};

export default function FieldNotesPage() {
  return (
    <SiteShell activeRoute="/field-notes">
      <main id="main-content" className="flex-1">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Events", path: "/field-notes" },
          ]}
        />

        <header className="mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-2">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
            Events &amp; Hackathons
          </p>
          <h1 className="mt-2.5 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold tracking-[-0.038em] leading-[1.06] text-ink">
            Talks, webinars &amp; hackathons
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ink-secondary">
            Photographs, talk notes, and milestones from developer hackathons,
            technical webinars, and engineering meetups.
          </p>
        </header>

        <FieldNotesGallery events={EVENTS} hideHeader showEmptyState />
      </main>
      <ContactFooter hideContactSection />
    </SiteShell>
  );
}
