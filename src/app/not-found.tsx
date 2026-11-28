import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, FolderGit2, Mail } from "lucide-react";
import { SiteShell } from "@/components/chrome/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ContactFooter } from "@/components/sections/ContactFooter";

export const metadata: Metadata = {
  title: "404: Page Not Found — Hamdan Ali",
  description:
    "The page you requested could not be found. Explore Hamdan Ali's full-stack web, mobile, and AI case studies or return to the portfolio overview.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <SiteShell activeRoute="/404">
      <main id="main-content" className="flex-1">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "404 Not Found", path: "/404" },
          ]}
        />

        <section className="mx-auto max-w-[1200px] px-4 sm:px-8 py-16 sm:py-24 border-b border-hairline">
          <SpotlightCard className="p-8 sm:p-12 max-w-2xl">
            <p className="font-mono text-xs text-signal">404 · Not Found</p>

            <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.4rem)] font-semibold tracking-[-0.038em] leading-[1.06] text-ink">
              Page not found
            </h1>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-secondary">
              The URL you requested doesn&apos;t match an active page or project
              case study. Use one of the links below to continue exploring.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Link
                href="/"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-ink px-5 text-xs font-medium text-canvas hover:opacity-90"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Overview</span>
              </Link>

              <Link
                href="/work"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-surface-2/60 px-4 text-xs font-medium text-ink hover:border-strong"
              >
                <FolderGit2 className="h-3.5 w-3.5 text-signal" />
                <span>Selected Work</span>
              </Link>

              <Link
                href="/stack"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-surface-1 px-4 text-xs font-medium text-ink-secondary hover:border-strong hover:text-ink"
              >
                <Compass className="h-3.5 w-3.5 text-telemetry" />
                <span>Stack</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-surface-1 px-4 text-xs font-medium text-ink-secondary hover:border-strong hover:text-ink"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Contact</span>
              </Link>
            </div>
          </SpotlightCard>
        </section>
      </main>
      <ContactFooter hideContactSection />
    </SiteShell>
  );
}
