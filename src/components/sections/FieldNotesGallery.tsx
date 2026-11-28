"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  UserCheck,
  X,
} from "lucide-react";
import { EVENTS, type PortfolioEvent } from "@/content/events";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { bindDialogDismissHandlers, closeDialogSmoothly, cn } from "@/lib/utils";

interface GallerySlide {
  key: string;
  eventId: string;
  eventTitle: string;
  date: string;
  location: string;
  role: string;
  description: string;
  tags: string[];
  src: string;
  alt: string;
  width: number;
  height: number;
}

export function FieldNotesGallery({
  events = EVENTS,
  hideHeader = false,
  showEmptyState = false,
}: {
  events?: PortfolioEvent[];
  hideHeader?: boolean;
  showEmptyState?: boolean;
}) {
  const [activeTag, setActiveTag] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const topHighlights = useMemo(
    () => events.filter((item) => item.featured).slice(0, 5),
    [events]
  );

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const ev of events) {
      for (const tag of ev.tags) {
        set.add(tag);
      }
    }
    return ["All", ...Array.from(set)];
  }, [events]);

  const allSlides = useMemo<GallerySlide[]>(() => {
    const list: GallerySlide[] = [];
    for (const ev of events) {
      ev.images.forEach((img, idx) => {
        list.push({
          key: `${ev.id}-${idx}`,
          eventId: ev.id,
          eventTitle: ev.title,
          date: ev.date,
          location: ev.location,
          role: ev.role,
          description: ev.description,
          tags: ev.tags,
          src: img.src,
          alt: img.alt,
          width: img.width ?? 1200,
          height: img.height ?? 800,
        });
      });
    }
    return list;
  }, [events]);

  const filteredSlides = useMemo(() => {
    if (activeTag === "All") return allSlides;
    return allSlides.filter((slide) => slide.tags.includes(activeTag));
  }, [allSlides, activeTag]);

  const activeSlidesList =
    filteredSlides.length > 0 ? filteredSlides : allSlides;

  const openLightboxByEvent = useCallback(
    (eventId: string) => {
      const idxInFiltered = filteredSlides.findIndex(
        (s) => s.eventId === eventId
      );
      if (idxInFiltered >= 0) {
        setLightboxIdx(idxInFiltered);
      } else {
        setActiveTag("All");
        const idxInAll = allSlides.findIndex((s) => s.eventId === eventId);
        if (idxInAll >= 0) setLightboxIdx(idxInAll);
      }
    },
    [allSlides, filteredSlides]
  );

  const closeLightbox = useCallback(() => {
    void closeDialogSmoothly(dialogRef.current, () => {
      setLightboxIdx(null);
    });
  }, []);

  const stepSlide = useCallback(
    (delta: number) => {
      setLightboxIdx((prev) => {
        if (prev === null || activeSlidesList.length === 0) return prev;
        return (
          (prev + delta + activeSlidesList.length) % activeSlidesList.length
        );
      });
    },
    [activeSlidesList.length]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxIdx !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      void closeDialogSmoothly(dialog);
    }
  }, [lightboxIdx]);

  useEffect(() => {
    return bindDialogDismissHandlers(dialogRef.current, () => {
      setLightboxIdx(null);
    });
  }, []);

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepSlide(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepSlide(-1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    const end = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !end) return;

    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy)) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  };

  if (events.length === 0) {
    if (!showEmptyState) return null;

    return (
      <section
        id="field-notes"
        aria-label="Tech Events and Hackathons"
        className="border-b border-hairline py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="rounded-2xl border border-hairline bg-surface-1 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface-2 text-ink-secondary">
                <Calendar className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-ink">
                  No event entries published yet
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                  Add hackathon or conference entries in{" "}
                  <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-ink">
                    content/events.ts
                  </code>{" "}
                  to populate the gallery automatically.
                </p>
              </div>
            </div>

            <Link
              href="/work"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-hairline bg-surface-2/60 px-3.5 text-xs font-medium text-ink hover:border-strong transition-colors"
            >
              <span>Browse Selected Work</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const currentSlide =
    lightboxIdx !== null ? activeSlidesList[lightboxIdx] ?? null : null;

  return (
    <section
      id="field-notes"
      aria-labelledby={hideHeader ? undefined : "field-notes-heading"}
      aria-label={hideHeader ? "Events and Hackathons" : undefined}
      className="relative border-b border-hairline py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 space-y-12">
        {!hideHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
                Events &amp; Hackathons
              </p>
              <h2
                id="field-notes-heading"
                className="text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold tracking-[-0.035em] leading-[1.1] text-ink"
              >
                Talks, webinars &amp; hackathons
              </h2>
            </div>

            <Link
              href="/field-notes"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              <span>Open full events archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {topHighlights.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {topHighlights.map((ev, index) => {
              const cover = ev.images[0];
              const isWide = index < 2;

              return (
                <SpotlightCard
                  key={ev.id}
                  className={cn(
                    "overflow-hidden flex flex-col justify-between p-0",
                    isWide ? "lg:col-span-3" : "lg:col-span-2"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => openLightboxByEvent(ev.id)}
                    className="group flex h-full w-full flex-col text-left cursor-pointer focus:outline-none"
                  >
                    {cover && (
                      <div
                        className={cn(
                          "relative w-full overflow-hidden border-b border-hairline bg-surface-2",
                          isWide ? "aspect-[16/10]" : "aspect-[16/11]"
                        )}
                      >
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          width={cover.width ?? 1200}
                          height={cover.height ?? 800}
                          loading={index < 2 ? "eager" : "lazy"}
                          sizes={
                            isWide
                              ? "(max-width: 768px) 92vw, 580px"
                              : "(max-width: 768px) 92vw, 380px"
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {ev.date}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-ink-secondary">
                            <UserCheck className="h-3 w-3 text-telemetry" />
                            {ev.role}
                          </span>
                        </div>

                        <h3 className="text-lg font-semibold tracking-tight text-ink group-hover:text-signal transition-colors">
                          {ev.title}
                        </h3>

                        <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary line-clamp-2">
                          {ev.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-hairline pt-3 text-xs text-ink-muted">
                        <span className="inline-flex items-center gap-1 truncate">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span className="truncate">{ev.location}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-ink shrink-0">
                          <span>View</span>
                          <Expand className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        )}

        <div className="space-y-6 pt-4 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-base font-semibold text-ink">Photo Gallery</h3>

            <div
              role="group"
              aria-label="Filter event gallery by tag"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-hairline bg-surface-2/60 p-1 w-fit"
            >
              {allTags.map((tag) => {
                const active = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveTag(tag)}
                    className={cn(
                      "h-8 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "bg-surface-1 text-ink shadow-2xs"
                        : "text-ink-secondary hover:text-ink"
                    )}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filteredSlides.map((slide, idx) => (
              <figure
                key={slide.key}
                className="break-inside-avoid overflow-hidden rounded-2xl border border-hairline bg-surface-1"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open ${slide.eventTitle} photo in lightbox`}
                  className="group relative block w-full text-left cursor-pointer focus:outline-none"
                >
                  <div className="relative w-full overflow-hidden bg-surface-2">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      width={slide.width}
                      height={slide.height}
                      loading="lazy"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                      className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="p-4 space-y-1 border-t border-hairline">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                      <span>{slide.role}</span>
                      <span>{slide.date}</span>
                    </div>
                    <div className="text-sm font-semibold text-ink">
                      {slide.eventTitle}
                    </div>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="field-notes-lightbox-title"
        onKeyDown={handleDialogKeyDown}
        className="portfolio-dialog m-auto w-[min(95vw,980px)] max-h-[90vh] rounded-2xl border border-strong bg-surface-1 p-0 text-ink shadow-2xl overflow-hidden"
      >
        {currentSlide && (
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex flex-col max-h-[90vh] touch-pan-y"
          >
            <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 sm:px-6 py-3.5">
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-ink-muted tabular-nums">
                  {(lightboxIdx ?? 0) + 1} / {activeSlidesList.length} ·{" "}
                  {currentSlide.role}
                </div>
                <h3
                  id="field-notes-lightbox-title"
                  className="truncate text-sm sm:text-base font-semibold text-ink"
                >
                  {currentSlide.eventTitle}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous photo"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-2 text-ink hover:border-strong cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Next photo"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-2 text-ink hover:border-strong cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-2 text-ink hover:border-strong cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-y-auto bg-canvas p-4 sm:p-6 flex items-center justify-center">
              <Image
                src={currentSlide.src}
                alt={currentSlide.alt}
                width={currentSlide.width}
                height={currentSlide.height}
                sizes="(max-width: 1080px) 92vw, 920px"
                className="max-h-[60vh] w-auto rounded-xl object-contain border border-hairline"
              />
            </div>

            <div className="border-t border-hairline bg-surface-1 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-secondary">
              <span>{currentSlide.description}</span>
              <span className="text-ink-muted shrink-0">
                {currentSlide.date} · {currentSlide.location}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
