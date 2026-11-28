"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { GitHubMark } from "@/components/ui/GitHubMark";
import {
  CURATED_ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  PROFILE,
} from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

const INQUIRY_TOPICS = [
  "Full-Stack Role",
  "AI Product Build",
  "Mobile / Backend",
  "General Inquiry",
] as const;

export function ContactFooter({
  hideContactSection = false,
  headingAs: HeadingTag = "h2",
}: {
  hideContactSection?: boolean;
  headingAs?: "h1" | "h2";
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  const copyDirectEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const formattedSubject = `[Portfolio] ${topic}${
    senderName ? ` — ${senderName}` : ""
  }`;
  const formattedBody = `Hi Hamdan,\n\nTopic: ${topic}\nFrom: ${
    senderName || "Prospective Collaborator"
  }\n\n${message || "I reviewed your portfolio and would love to connect."}\n`;

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      formattedSubject
    )}&body=${encodeURIComponent(formattedBody)}`;
    window.location.href = mailto;
  };

  const copyStructuredBrief = () => {
    navigator.clipboard?.writeText(
      `To: ${PROFILE.email}\nSubject: ${formattedSubject}\n\n${formattedBody}`
    );
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      aria-labelledby={hideContactSection ? undefined : "contact-heading"}
      className={cn(
        "relative pb-12",
        hideContactSection ? "pt-8" : "pt-16 sm:pt-24"
      )}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 space-y-16">
        {/* Clean Contact Section */}
        {!hideContactSection && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 5 Columns */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
                  Contact
                </p>
                <HeadingTag
                  id="contact-heading"
                  className="text-[clamp(2rem,4vw,3.15rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-ink"
                >
                  Let&apos;s build something{" "}
                  <span className="font-serif italic font-normal text-signal">
                    dependable
                  </span>
                  .
                </HeadingTag>
                <p className="text-sm sm:text-base leading-relaxed text-ink-secondary pt-1">
                  Open to full-stack software engineering roles, AI product
                  teams, and select technical collaborations.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={copyDirectEmail}
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface-1 px-4 py-3.5 text-left transition-colors hover:border-strong cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-ink">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] text-ink-muted">
                        Direct Email
                      </div>
                      <div className="truncate font-mono text-xs sm:text-sm font-medium text-ink">
                        {PROFILE.email}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-hairline bg-surface-2/60 px-2.5 text-xs text-ink-secondary group-hover:text-ink">
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-telemetry" />
                        <span className="text-telemetry">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-surface-1 px-4 text-xs font-medium text-ink-secondary hover:border-strong hover:text-ink transition-colors"
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                    <span>github.com/Hamdanali3</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <span className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-surface-2/50 px-3.5 text-xs text-ink-muted">
                    <span className="h-2 w-2 rounded-full bg-telemetry" />
                    <span>Islamabad, PK · UTC+5</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Clean Direct Mailto Form */}
            <div className="lg:col-span-7">
              <SpotlightCard className="p-6 sm:p-8">
                <form onSubmit={handleDispatch} className="space-y-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-ink">
                      Topic
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {INQUIRY_TOPICS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={topic === item}
                          onClick={() => setTopic(item)}
                          className={cn(
                            "h-9 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer",
                            topic === item
                              ? "border-ink bg-ink text-canvas"
                              : "border-hairline bg-surface-2/50 text-ink-secondary hover:text-ink"
                          )}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="sender-name"
                      className="block text-xs font-medium text-ink"
                    >
                      Your name or team
                    </label>
                    <input
                      id="sender-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Jane Doe · Engineering Team"
                      className="h-10 w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-signal focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="inquiry-brief"
                      className="block text-xs font-medium text-ink"
                    >
                      Message
                    </label>
                    <textarea
                      id="inquiry-brief"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me a bit about the role, project scope, or timeline..."
                      className="w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-signal focus:outline-none resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex h-10 items-center gap-2 rounded-xl bg-ink px-5 text-xs font-medium text-canvas transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Compose in Mail App</span>
                    </button>

                    <button
                      type="button"
                      onClick={copyStructuredBrief}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-hairline bg-surface-2/50 px-3.5 text-xs font-medium text-ink-secondary hover:text-ink cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-telemetry" />
                          <span className="text-telemetry">Copied message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy text</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </SpotlightCard>
            </div>
          </div>
        )}

        {/* Minimal Studio Footer */}
        <div className="border-t border-hairline pt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-hairline">
            <div className="lg:col-span-5 space-y-3">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-semibold text-canvas">
                  {PROFILE.monogram}
                </span>
                <span className="text-sm font-semibold tracking-tight text-ink">
                  {PROFILE.name}
                </span>
              </Link>
              <p className="max-w-xs text-xs leading-relaxed text-ink-secondary">
                {PROFILE.shortBio}
              </p>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <div className="text-xs font-semibold text-ink">Navigation</div>
              <ul className="space-y-2 text-xs text-ink-secondary">
                <li>
                  <Link href="/" className="hover:text-ink transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-ink transition-colors">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/stack" className="hover:text-ink transition-colors">
                    Stack
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journey"
                    className="hover:text-ink transition-colors"
                  >
                    Experience
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-ink transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <div className="text-xs font-semibold text-ink">Case Studies</div>
              <ul className="space-y-2 text-xs text-ink-secondary">
                {[...FLAGSHIP_PROJECTS, ...CURATED_ARCHIVE_PROJECTS].map(
                  (proj) => (
                    <li key={proj.id}>
                      <Link
                        href={`/work/${proj.id}`}
                        className="hover:text-ink transition-colors"
                      >
                        {proj.title}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <div className="text-xs font-semibold text-ink">Connect</div>
              <ul className="space-y-2 text-xs text-ink-secondary">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink transition-colors inline-flex items-center gap-1"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-ink transition-colors"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="hover:text-ink transition-colors text-ink-muted"
                  >
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-ink-muted">
            <span>© {new Date("2026-11-28T00:00:00Z").getUTCFullYear()} {PROFILE.name}. All rights reserved.</span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs text-ink-secondary hover:text-ink transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
