"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check, Copy } from "lucide-react";
import hamdanPortrait from "../../../public/images/hamdan.jpg";
import { GitHubMark } from "@/components/ui/GitHubMark";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { FLAGSHIP_PROJECTS, HERO_METRICS, PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-hairline studio-hero-glow pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-dot-grid opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns: Clean Studio Typography & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface-1/90 px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-telemetry" />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-medium tracking-tight text-ink-muted">
                {PROFILE.name} · {PROFILE.location}
              </p>

              <h1
                id="hero-heading"
                className="text-[clamp(2.35rem,4.8vw,4.15rem)] font-semibold tracking-[-0.04em] leading-[1.06] text-ink"
              >
                Building reliable full-stack &amp;{" "}
                <span className="font-serif italic font-normal text-signal tracking-[-0.01em]">
                  AI products
                </span>{" "}
                for real-world operations.
              </h1>

              <p className="max-w-[58ch] text-base sm:text-[17px] leading-[1.68] text-ink-secondary">
                BS Software Engineering at{" "}
                <strong className="font-medium text-ink">
                  Air University, Islamabad
                </strong>{" "}
                and software engineering alumnus at{" "}
                <strong className="font-medium text-ink">
                  HindukushSoft Technologies
                </strong>
                . I architect production web platforms, guardrailed AI copilots,
                and cross-platform mobile apps with{" "}
                <strong className="font-medium text-ink">
                  Next.js, Laravel 12, Flutter, and Python
                </strong>
                .
              </p>
            </div>

            {/* Clean Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#work"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-ink px-5 text-sm font-medium text-canvas transition-opacity duration-150 hover:opacity-90"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </Link>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-hairline bg-surface-1 px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-strong hover:bg-surface-2/50"
              >
                <GitHubMark className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-hairline bg-surface-1 px-4 font-mono text-xs text-ink-secondary transition-colors duration-150 hover:border-strong hover:text-ink cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-telemetry" />
                    <span className="text-telemetry">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-ink-muted" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Crisp Portrait + Direct Live Product Links */}
          <div className="lg:col-span-5">
            <SpotlightCard className="p-4 sm:p-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-hairline bg-surface-2">
                <Image
                  src={hamdanPortrait}
                  alt="Portrait of Hamdan Ali, Full-Stack & AI Product Engineer"
                  priority
                  placeholder="blur"
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 520px, 460px"
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 px-0.5">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-base font-semibold tracking-tight text-ink">
                      {PROFILE.name}
                    </span>
                    <span
                      lang="ur"
                      dir="rtl"
                      className="urdu-nastaliq text-xs text-ink-muted"
                    >
                      {PROFILE.urduName}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mt-0.5">
                    BS Software Engineering · Air University
                  </p>
                </div>

                <span className="rounded-lg border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-secondary">
                  UTC+5
                </span>
              </div>

              <div className="mt-4 border-t border-hairline pt-3.5 space-y-2">
                <div className="text-[11px] font-medium text-ink-muted px-0.5">
                  Live Production Deployments
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {FLAGSHIP_PROJECTS.map((proj) => (
                    <a
                      key={proj.id}
                      href={proj.liveUrl ?? proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center justify-between rounded-xl border border-hairline bg-surface-2/50 px-3 py-2.5 transition-colors duration-150 hover:border-strong hover:bg-surface-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] text-telemetry font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-telemetry" />
                          <span>Live App</span>
                        </div>
                        <div className="truncate text-xs font-semibold text-ink mt-0.5">
                          {proj.title}
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-ink" />
                    </a>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Clean 4-Column Proof Strip (No Fake Bars) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="bg-surface-1 p-5 sm:p-6">
              <div className="font-mono text-2xl sm:text-[28px] font-semibold tracking-tight text-ink tabular-nums">
                {item.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-ink">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-ink-muted leading-relaxed">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
