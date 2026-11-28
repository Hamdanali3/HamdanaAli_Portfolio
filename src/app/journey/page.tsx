import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/chrome/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience & Education — Hamdan Ali",
  description:
    "Engineering timeline of Hamdan Ali: BS Software Engineering at Air University Islamabad, Full-Stack Developer Internship at HindukushSoft Technologies, and shipped web, mobile, and ML platforms.",
  alternates: {
    canonical: absoluteUrl("/journey"),
  },
  openGraph: {
    title: "Experience & Education — Hamdan Ali",
    description:
      "From BS Software Engineering at Air University Islamabad to full-stack internship builds at HindukushSoft Technologies and live cloud platforms.",
    url: absoluteUrl("/journey"),
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Experience & Education of Hamdan Ali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Experience & Education — Hamdan Ali",
    description:
      "From BS Software Engineering at Air University Islamabad to full-stack internship builds at HindukushSoft Technologies and live cloud platforms.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Experience & Education of Hamdan Ali",
      },
    ],
  },
};

export default function JourneyPage() {
  return (
    <SiteShell activeRoute="/journey">
      <main id="main-content" className="flex-1">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Experience", path: "/journey" },
          ]}
        />

        <header className="mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-2">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
            Experience &amp; Education
          </p>
          <h1 className="mt-2.5 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold tracking-[-0.038em] leading-[1.06] text-ink">
            Production delivery, internship &amp; education
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ink-secondary">
            Consistent software delivery across Air University Islamabad
            coursework, an 8-week engineering internship at HindukushSoft
            Technologies, and live cloud platforms.
          </p>
        </header>

        <JourneyTimeline hideHeader />
      </main>
      <ContactFooter hideContactSection />
    </SiteShell>
  );
}
