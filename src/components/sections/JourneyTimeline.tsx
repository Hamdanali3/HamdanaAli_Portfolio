import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { JOURNEY, PROFILE } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function JourneyTimeline({
  hideHeader = false,
}: {
  hideHeader?: boolean;
}) {
  return (
    <section
      id="journey"
      aria-labelledby={hideHeader ? undefined : "journey-heading"}
      aria-label={hideHeader ? "Experience and Education" : undefined}
      className="relative border-b border-hairline py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 4 Columns: Section Intro */}
          {!hideHeader && (
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
                Experience &amp; Education
              </p>
              <h2
                id="journey-heading"
                className="text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold tracking-[-0.035em] leading-[1.1] text-ink"
              >
                Production track &amp; academic foundation
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Combining BS Software Engineering studies at Air University
                Islamabad with hands-on full-stack internship delivery at
                HindukushSoft Technologies.
              </p>
              <div className="pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-signal transition-colors"
                >
                  <span>Explore commit history on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* Right Columns: Clean Chronological Cards */}
          <div
            className={
              hideHeader ? "lg:col-span-12 space-y-5" : "lg:col-span-8 space-y-5"
            }
          >
            {JOURNEY.map((item) => (
              <SpotlightCard
                key={item.title}
                className="p-6 sm:p-7 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-signal">
                    {item.period}
                  </span>
                  <span className="rounded-md border border-hairline bg-surface-2 px-2.5 py-0.5 text-[11px] text-ink-muted">
                    {item.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary">
                    <span className="font-medium text-ink">
                      {item.organization}
                    </span>
                    <span aria-hidden="true" className="text-ink-muted">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>

                <ul className="space-y-2 pt-0.5">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-ink-secondary"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-telemetry" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-hairline pt-4">
                  {item.internalRoute && (
                    <Link
                      href={item.internalRoute}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-hairline bg-surface-2/60 px-3 text-xs font-medium text-ink transition-colors hover:border-strong"
                    >
                      <span>{item.internalRouteLabel ?? "Case Study"}</span>
                      <ArrowUpRight className="h-3 w-3 text-ink-muted" />
                    </Link>
                  )}
                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-hairline bg-surface-1 px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-strong hover:text-ink"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
