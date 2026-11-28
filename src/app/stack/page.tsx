import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/chrome/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArchitectureBento } from "@/components/sections/ArchitectureBento";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Technical Stack & Principles — Hamdan Ali",
  description:
    "Proof-backed engineering stack and core software principles of Hamdan Ali: Next.js App Router, TypeScript, Laravel 12, Flutter, Python, XGBoost, PostgreSQL, and Groq AI copilots.",
  alternates: {
    canonical: absoluteUrl("/stack"),
  },
  openGraph: {
    title: "Technical Stack & Principles — Hamdan Ali",
    description:
      "Every capability linked directly to shipped repositories and case studies: Next.js, TypeScript, Laravel 12, Flutter, Python, and AI guardrails.",
    url: absoluteUrl("/stack"),
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Technical Stack & Principles of Hamdan Ali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical Stack & Principles — Hamdan Ali",
    description:
      "Every capability linked directly to shipped repositories and case studies: Next.js, TypeScript, Laravel 12, Flutter, Python, and AI guardrails.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Technical Stack & Principles of Hamdan Ali",
      },
    ],
  },
};

export default function StackPage() {
  return (
    <SiteShell activeRoute="/stack">
      <main id="main-content" className="flex-1">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Stack", path: "/stack" },
          ]}
        />

        <header className="mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-2">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
            Capabilities &amp; Stack
          </p>
          <h1 className="mt-2.5 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold tracking-[-0.038em] leading-[1.06] text-ink">
            Proof-backed stack &amp; engineering principles
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ink-secondary">
            Zero arbitrary percentage bars — every framework, database, and AI
            integration is linked directly to the shipped system where it runs.
          </p>
        </header>

        <ArchitectureBento hideHeader />
      </main>
      <ContactFooter hideContactSection />
    </SiteShell>
  );
}
