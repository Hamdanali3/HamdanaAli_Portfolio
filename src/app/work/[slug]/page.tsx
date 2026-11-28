import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
} from "lucide-react";
import { SiteShell } from "@/components/chrome/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GitHubMark } from "@/components/ui/GitHubMark";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectSimulator } from "@/components/simulators/ProjectSimulators";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { IEEE_RESEARCH, PROJECTS } from "@/data/portfolio";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    return {
      title: "Project Not Found — Hamdan Ali",
      robots: { index: false, follow: true },
    };
  }

  const pageTitle = `${project.title} — Case Study | Hamdan Ali`;
  const pageUrl = absoluteUrl(`/work/${project.id}`);
  const ogImageUrl = project.screenshots[0]?.url ?? DEFAULT_OG_IMAGE;
  const ogImageAlt = `${project.title}: ${project.subtitle}`;

  return {
    title: pageTitle,
    description: project.summary,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: pageTitle,
      description: project.summary,
      url: pageUrl,
      siteName: SITE_NAME,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: project.summary,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const projectIdx = PROJECTS.findIndex((p) => p.id === slug);

  if (projectIdx === -1) {
    notFound();
  }

  const project = PROJECTS[projectIdx];
  const prevProject =
    projectIdx > 0 ? PROJECTS[projectIdx - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    projectIdx < PROJECTS.length - 1 ? PROJECTS[projectIdx + 1] : PROJECTS[0];

  const isMlStudy = project.id === "edge-iiotset-pp-psfe";

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    codeRepository: project.repoUrl,
    url: absoluteUrl(`/work/${project.id}`),
    programmingLanguage: project.stack,
    author: {
      "@type": "Person",
      name: "Hamdan Ali",
      url: absoluteUrl("/"),
    },
  };

  return (
    <SiteShell activeRoute="/work">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <main id="main-content" className="flex-1">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.id}` },
          ]}
        />

        <article className="mx-auto max-w-[1200px] px-4 sm:px-8 py-10 sm:py-16 space-y-14 border-b border-hairline">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
            <Link
              href="/work"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-hairline bg-surface-1 px-3.5 text-xs font-medium text-ink-secondary hover:border-strong hover:text-ink transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Projects</span>
            </Link>

            <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
              <span>{project.index}</span>
              <span>·</span>
              <span>{project.category}</span>
            </div>
          </div>

          {/* Hero Overview & Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface-2 px-3 py-1 text-xs font-medium text-ink-secondary">
                {project.liveUrl && (
                  <span className="h-2 w-2 rounded-full bg-telemetry" />
                )}
                <span>{project.accentTag}</span>
              </div>

              <h1 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold tracking-[-0.038em] leading-[1.06] text-ink">
                {project.title}
              </h1>

              <p className="text-lg sm:text-xl text-ink-muted font-normal">
                {project.subtitle}
              </p>

              <p className="text-base leading-[1.72] text-ink-secondary max-w-2xl">
                {project.summary}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-ink px-5 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                  >
                    <span>Open Live Application</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-surface-1 px-4 text-xs font-medium text-ink transition-colors hover:border-strong"
                >
                  <GitHubMark className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>
                {project.paperUrl && (
                  <a
                    href={project.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-surface-2/60 px-4 text-xs font-medium text-ink transition-colors hover:border-strong"
                  >
                    <FileText className="h-3.5 w-3.5 text-signal" />
                    <span>Read Study PDF</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard className="p-6 space-y-5">
                <div className="text-xs font-semibold text-ink">
                  Key Metrics
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-hairline bg-surface-2/50 p-3.5"
                    >
                      <div className="font-mono text-lg font-semibold text-ink tabular-nums">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-xs text-ink-muted">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-hairline pt-4 space-y-2.5">
                  <div className="text-xs font-semibold text-ink">
                    Technology Stack
                  </div>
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
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Interactive Product Simulator Frame */}
          {project.simulator && (
            <div className="overflow-hidden rounded-2xl border border-hairline bg-surface-2/50">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-surface-2 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
                  </div>
                  <span className="ml-2 text-xs font-medium text-ink">
                    Interactive Preview · {project.title}
                  </span>
                </div>
                {project.liveHostname && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted hover:text-ink"
                  >
                    <Globe className="h-3 w-3 text-telemetry" />
                    <span>{project.liveHostname}</span>
                  </a>
                )}
              </div>
              <div className="p-4 sm:p-6">
                <ProjectSimulator kind={project.simulator} />
              </div>
            </div>
          )}

          {/* Problem vs Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SpotlightCard className="p-6 sm:p-8 space-y-3">
              <div className="text-xs font-medium text-signal">Problem</div>
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                Operational Context
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.72] text-ink-secondary">
                {project.problemStatement}
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6 sm:p-8 space-y-3">
              <div className="text-xs font-medium text-telemetry">
                Architecture
              </div>
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                System Design &amp; Boundaries
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.72] text-ink-secondary">
                {project.architectureSummary}
              </p>
            </SpotlightCard>
          </div>

          {/* Engineering Highlights */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              Engineering Decisions &amp; Verification
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.engineeringHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-hairline bg-surface-1 p-5 text-sm leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-telemetry" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ML Research Audit & Benchmark Table (Exclusively on PP-PSFE Study Page) */}
          {isMlStudy && (
            <div className="space-y-8 border-t border-hairline pt-10">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
                  {IEEE_RESEARCH.manuscriptTag}
                </p>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                  Dataset Leakage Audit &amp; 4-Model Benchmark
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary max-w-3xl">
                  {IEEE_RESEARCH.abstractSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {IEEE_RESEARCH.auditFindings.map((finding) => (
                  <div
                    key={finding.code}
                    className="rounded-2xl border border-hairline bg-surface-1 p-5 space-y-1.5"
                  >
                    <div className="font-mono text-[11px] font-medium text-signal">
                      {finding.code}
                    </div>
                    <h3 className="text-sm font-semibold text-ink">
                      {finding.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-secondary">
                      {finding.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto rounded-2xl border border-hairline bg-surface-1">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-hairline bg-surface-2/60 font-mono text-[11px] text-ink-muted">
                    <tr>
                      <th className="px-4 py-3 font-medium">Model Family</th>
                      <th className="px-4 py-3 font-medium">Accuracy</th>
                      <th className="px-4 py-3 font-medium">Macro F1</th>
                      <th className="px-4 py-3 font-medium">ROC-AUC</th>
                      <th className="px-4 py-3 font-medium">Overfit Gap</th>
                      <th className="px-4 py-3 font-medium">Latency / 1k</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline font-mono tabular-nums">
                    {IEEE_RESEARCH.benchmarkRows.map((row) => (
                      <tr
                        key={row.model}
                        className={
                          row.isSelected
                            ? "bg-signal/5 font-semibold text-ink"
                            : "text-ink-secondary"
                        }
                      >
                        <td className="px-4 py-3 font-sans">{row.model}</td>
                        <td className="px-4 py-3">{row.accuracy.toFixed(2)}%</td>
                        <td className="px-4 py-3">{row.macroF1.toFixed(4)}</td>
                        <td className="px-4 py-3">{row.rocAuc.toFixed(4)}</td>
                        <td className="px-4 py-3">{row.overfitGap}</td>
                        <td className="px-4 py-3">{row.inferenceMsPer1k} ms</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Product Screenshots */}
          {project.screenshots.length > 0 && (
            <div className="space-y-5">
              <h2 className="text-xl font-semibold tracking-tight text-ink">
                Product Screens &amp; Artifacts
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.label}
                    className="overflow-hidden rounded-2xl border border-hairline bg-surface-1 flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-2">
                      <Image
                        src={shot.url}
                        alt={`${project.title}: ${shot.label}`}
                        width={1200}
                        height={750}
                        loading="lazy"
                        sizes="(max-width: 768px) 92vw, 560px"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <figcaption className="border-t border-hairline p-4 space-y-1">
                      <div className="text-xs font-semibold text-ink">
                        {shot.label}
                      </div>
                      <p className="text-xs text-ink-secondary">
                        {shot.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* Adjacent Case Studies */}
          <nav
            aria-label="Adjacent case studies"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-hairline"
          >
            <Link
              href={`/work/${prevProject.id}`}
              className="group rounded-2xl border border-hairline bg-surface-1 p-5 transition-colors hover:border-strong"
            >
              <div className="text-xs text-ink-muted">← Previous</div>
              <div className="mt-1 text-base font-semibold text-ink group-hover:text-signal transition-colors">
                {prevProject.title}
              </div>
              <div className="mt-0.5 text-xs text-ink-secondary truncate">
                {prevProject.subtitle}
              </div>
            </Link>

            <Link
              href={`/work/${nextProject.id}`}
              className="group rounded-2xl border border-hairline bg-surface-1 p-5 text-left sm:text-right transition-colors hover:border-strong"
            >
              <div className="text-xs text-ink-muted">Next →</div>
              <div className="mt-1 text-base font-semibold text-ink group-hover:text-signal transition-colors inline-flex items-center gap-1.5">
                <span>{nextProject.title}</span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted" />
              </div>
              <div className="mt-0.5 text-xs text-ink-secondary truncate">
                {nextProject.subtitle}
              </div>
            </Link>
          </nav>
        </article>
      </main>
      <ContactFooter hideContactSection />
    </SiteShell>
  );
}
