"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Play,
} from "lucide-react";
import { GitHubMark } from "@/components/ui/GitHubMark";
import {
  ADDITIONAL_ARCHIVE_PROJECTS,
  CURATED_ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  type PortfolioProject,
} from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectSimulator } from "@/components/simulators/ProjectSimulators";
import { cn } from "@/lib/utils";

interface WorkShowcaseProps {
  hideHeader?: boolean;
  showAdditionalLabs?: boolean;
}

function FlagshipShowcaseCard({ project }: { project: PortfolioProject }) {
  const hasScreenshots = project.screenshots.length > 0;
  const [viewMode, setViewMode] = useState<"interactive" | "screens">(
    "interactive"
  );
  const [activeShotIdx, setActiveShotIdx] = useState(0);

  const currentShot = project.screenshots[activeShotIdx] ?? project.screenshots[0];

  return (
    <SpotlightCard className="rounded-3xl p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left 5 Columns: Crisp Product Story, Pipeline, Metrics & Links */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-ink-muted">
                {project.index} · {project.category}
              </span>
              {project.liveUrl && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-telemetry/25 bg-telemetry/10 px-2.5 py-0.5 text-[11px] font-medium text-telemetry">
                  <span className="h-1.5 w-1.5 rounded-full bg-telemetry" />
                  <span>Live in Production</span>
                </span>
              )}
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-ink">
                <Link
                  href={`/work/${project.id}`}
                  className="hover:text-signal transition-colors"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm font-medium text-ink-muted">
                {project.subtitle}
              </p>
              <p className="mt-3 text-sm leading-[1.68] text-ink-secondary">
                {project.summary}
              </p>
            </div>

            {/* Clean System Architecture Flow */}
            {project.visualPipeline && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                {project.visualPipeline.map((node) => (
                  <div
                    key={node.step}
                    className="rounded-xl border border-hairline bg-surface-2/50 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <span className="font-mono text-[10px] text-signal">
                        {node.step}
                      </span>
                      <span className="truncate">{node.title}</span>
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-ink-muted truncate">
                      {node.tech}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Clean 2x2 Metrics Grid (Zero Fake Progress Bars) */}
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline">
              {project.metrics.slice(0, 4).map((m) => (
                <div key={m.label} className="bg-surface-1 p-3">
                  <div className="font-mono text-sm sm:text-base font-semibold text-ink tabular-nums">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-ink-muted truncate">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border-t border-hairline pt-4">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-hairline bg-surface-2/60 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-ink px-4 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  <span>Open Live App</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              <Link
                href={`/work/${project.id}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-hairline bg-surface-2/60 px-4 text-xs font-medium text-ink transition-colors hover:border-strong hover:bg-surface-2"
              >
                <span>Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-hairline bg-surface-1 px-3.5 text-xs font-medium text-ink-secondary transition-colors hover:border-strong hover:text-ink"
              >
                <GitHubMark className="h-3.5 w-3.5" />
                <span>Source</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right 7 Columns: Clean Browser / Studio Product Frame */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-hairline bg-surface-2/60">
            {/* Subtle Window Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-surface-2 px-4 py-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
                </div>
                {project.liveHostname && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface-1 px-2.5 py-1 font-mono text-[11px] text-ink-muted hover:text-ink truncate"
                  >
                    <Globe className="h-3 w-3 shrink-0 text-telemetry" />
                    <span className="truncate">{project.liveHostname}</span>
                  </a>
                )}
              </div>

              {hasScreenshots ? (
                <div className="inline-flex rounded-lg border border-hairline bg-surface-1 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setViewMode("interactive")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer",
                      viewMode === "interactive"
                        ? "bg-surface-2 text-ink"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    <Play className="h-3 w-3 text-signal" />
                    <span>Interactive</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("screens")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer",
                      viewMode === "screens"
                        ? "bg-surface-2 text-ink"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    <ImageIcon className="h-3 w-3 text-signal" />
                    <span>Screens ({project.screenshots.length})</span>
                  </button>
                </div>
              ) : (
                <span className="font-mono text-[11px] text-ink-muted">
                  Interactive Preview
                </span>
              )}
            </div>

            {/* Stage Content */}
            <div className="p-3 sm:p-5">
              {viewMode === "screens" && currentShot ? (
                <div className="space-y-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-hairline bg-surface-1">
                    <Image
                      src={currentShot.url}
                      alt={`${project.title}: ${currentShot.label}`}
                      width={1200}
                      height={750}
                      sizes="(max-width: 1024px) 92vw, 680px"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                    <p className="text-xs text-ink-secondary">
                      <strong className="font-medium text-ink">
                        {currentShot.label}:
                      </strong>{" "}
                      {currentShot.caption}
                    </p>
                    <div className="flex items-center gap-1 shrink-0">
                      {project.screenshots.map((s, idx) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => setActiveShotIdx(idx)}
                          aria-label={`View screenshot ${idx + 1}: ${s.label}`}
                          className={cn(
                            "h-7 rounded-md px-2 font-mono text-[11px] transition-colors cursor-pointer",
                            idx === activeShotIdx
                              ? "bg-ink text-canvas font-medium"
                              : "bg-surface-1 text-ink-muted hover:text-ink border border-hairline"
                          )}
                        >
                          0{idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                project.simulator && (
                  <ProjectSimulator kind={project.simulator} />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export function WorkShowcase({
  hideHeader = false,
  showAdditionalLabs = false,
}: WorkShowcaseProps) {
  return (
    <section
      id="work"
      aria-labelledby={hideHeader ? undefined : "work-heading"}
      aria-label={hideHeader ? "Selected Work and Engineering Archive" : undefined}
      className="relative border-b border-hairline py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 space-y-16 sm:space-y-20">
        {/* Part 1: Flagship Production Platforms */}
        <div className="space-y-8 sm:space-y-10">
          {!hideHeader && (
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
                  Selected Work
                </p>
                <h2
                  id="work-heading"
                  className="text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold tracking-[-0.035em] leading-[1.1] text-ink"
                >
                  Flagship production platforms
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
                Two live cloud systems architected end-to-end — try the
                interactive product previews right here or open the deployed
                applications.
              </p>
            </div>
          )}

          <div className="space-y-8">
            {FLAGSHIP_PROJECTS.map((project) => (
              <FlagshipShowcaseCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Part 2: Curated Engineering Archive (UniSelection v2.0 & Edge-IIoTset PP-PSFE) */}
        <div className="space-y-8 border-t border-hairline pt-14 sm:pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Curated Archive
              </p>
              <h3 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-ink">
                Mobile engineering &amp; applied ML research
              </h3>
            </div>
            {!showAdditionalLabs && (
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
              >
                <span>View full project index</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CURATED_ARCHIVE_PROJECTS.map((project) => (
              <SpotlightCard
                key={project.id}
                className="flex flex-col justify-between p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-ink-muted">
                      {project.index} · {project.category}
                    </span>
                    <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
                      {project.accentTag}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-ink">
                      <Link
                        href={`/work/${project.id}`}
                        className="hover:text-signal transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h4>
                    <p className="mt-1 text-xs font-medium text-ink-muted">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-[1.68] text-ink-secondary">
                      {project.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-hairline bg-surface-2/50 p-3"
                      >
                        <div className="font-mono text-sm font-semibold text-ink tabular-nums">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[11px] text-ink-muted line-clamp-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 border-t border-hairline pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-hairline bg-surface-2/60 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/work/${project.id}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                    >
                      <span>Case Study &amp; Demo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.paperUrl && (
                      <a
                        href={project.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-hairline bg-surface-2/60 px-3 text-xs font-medium text-ink transition-colors hover:border-strong"
                      >
                        <FileText className="h-3.5 w-3.5 text-signal" />
                        <span>Study PDF</span>
                      </a>
                    )}

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-hairline bg-surface-1 px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-strong hover:text-ink"
                    >
                      <GitHubMark className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Compact Additional Builds Row (TaskFlow & CRM Suite) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {ADDITIONAL_ARCHIVE_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface-1/70 px-5 py-4 transition-colors hover:border-strong"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {proj.index}
                    </span>
                    <Link
                      href={`/work/${proj.id}`}
                      className="text-sm font-semibold text-ink hover:text-signal transition-colors truncate"
                    >
                      {proj.title}
                    </Link>
                    <span className="hidden sm:inline rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                      {proj.accentTag}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary line-clamp-1">
                    {proj.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/work/${proj.id}`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-hairline bg-surface-2/60 px-3 text-xs font-medium text-ink hover:border-strong transition-colors"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${proj.title} GitHub repository`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-surface-1 text-ink-secondary hover:text-ink transition-colors"
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
