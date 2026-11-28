"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  CAPABILITIES,
  ENGINEERING_PRINCIPLES,
  PROJECTS,
  type CapabilityItem,
} from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

type DomainFilter = "all" | CapabilityItem["domain"];

const DOMAIN_FILTERS: { id: DomainFilter; label: string }[] = [
  { id: "all", label: "All Domains" },
  { id: "frontend", label: "Web UI" },
  { id: "backend", label: "APIs & Auth" },
  { id: "ai", label: "AI & ML" },
  { id: "mobile-data", label: "Mobile & Cloud" },
];

export function ArchitectureBento({
  hideHeader = false,
}: {
  hideHeader?: boolean;
}) {
  const [filter, setFilter] = useState<DomainFilter>("all");

  const visibleCapabilities =
    filter === "all"
      ? CAPABILITIES
      : CAPABILITIES.filter((c) => c.domain === filter);

  const projectMap = new Map(PROJECTS.map((p) => [p.id, p]));

  return (
    <section
      id="architecture"
      aria-labelledby={hideHeader ? undefined : "architecture-heading"}
      aria-label={hideHeader ? "Capabilities and Engineering Principles" : undefined}
      className="relative border-b border-hairline py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 space-y-12">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {!hideHeader ? (
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
                Capabilities &amp; Stack
              </p>
              <h2
                id="architecture-heading"
                className="text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold tracking-[-0.035em] leading-[1.1] text-ink"
              >
                Proof-backed engineering stack
              </h2>
            </div>
          ) : (
            <p className="text-sm text-ink-secondary">
              Filter capabilities by layer — every tool links directly to a
              shipped repository.
            </p>
          )}

          <div
            role="tablist"
            aria-label="Filter capabilities by domain"
            className="inline-flex flex-wrap gap-1 rounded-xl border border-hairline bg-surface-2/60 p-1 w-fit"
          >
            {DOMAIN_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "h-8 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "bg-surface-1 text-ink shadow-2xs"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Clean Studio Capability Cards (No Arbitrary Percentage Bars) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCapabilities.map((cap) => (
            <SpotlightCard
              key={cap.name}
              className="p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {cap.name}
                  </h3>
                  <span className="rounded-md border border-hairline bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                    {cap.domainLabel}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {cap.roleSummary}
                </p>

                <div className="divide-y divide-hairline rounded-xl border border-hairline bg-surface-2/40">
                  {cap.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-3.5 py-2.5"
                    >
                      <span className="text-xs font-semibold text-ink">
                        {tool.name}
                      </span>
                      <span className="text-xs text-ink-muted">
                        {tool.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
                <span className="text-xs text-ink-muted">Shipped in</span>
                <div className="flex flex-wrap gap-1.5">
                  {cap.provenByProjectIds.map((pid) => {
                    const proj = projectMap.get(pid);
                    if (!proj) return null;
                    return (
                      <Link
                        key={pid}
                        href={`/work/${pid}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface-2/60 px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-strong hover:text-signal"
                      >
                        <CheckCircle2 className="h-3 w-3 text-telemetry" />
                        <span>{proj.title}</span>
                        <ArrowUpRight className="h-3 w-3 text-ink-muted" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* 3 Core Engineering Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {ENGINEERING_PRINCIPLES.map((p) => (
            <div
              key={p.number}
              className="rounded-2xl border border-hairline bg-surface-2/40 p-6 space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-medium text-ink-muted">
                  Principle {p.number}
                </span>
                <Link
                  href={`/work/${p.projectId}`}
                  className="inline-flex items-center gap-1 font-medium text-signal hover:underline underline-offset-4"
                >
                  <span>{p.source}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
              <h3 className="text-base font-semibold tracking-tight text-ink">
                {p.title}
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-ink-secondary">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
