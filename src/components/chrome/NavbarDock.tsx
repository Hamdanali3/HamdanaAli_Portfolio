"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Menu, Monitor, Moon, Search, Sun, X } from "lucide-react";
import { GitHubMark } from "@/components/ui/GitHubMark";
import { cn } from "@/lib/utils";
import { PROFILE } from "@/data/portfolio";

export type ThemeChoice = "system" | "dark" | "light";

export type ActiveRouteId =
  | "/"
  | "/work"
  | "/field-notes"
  | "/stack"
  | "/journey"
  | "/contact"
  | "/404";

interface NavbarDockProps {
  activeRoute?: ActiveRouteId;
  hasEventsSection?: boolean;
  onOpenCommandPalette: () => void;
  themeChoice: ThemeChoice;
  onSelectTheme: (choice: ThemeChoice) => void;
}

function subscribeDarkScheme(cb: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getDarkSchemeSnapshot() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getDarkSchemeServerSnapshot() {
  return true;
}

export function NavbarDock({
  activeRoute = "/",
  hasEventsSection = false,
  onOpenCommandPalette,
  themeChoice,
  onSelectTheme,
}: NavbarDockProps) {
  const [scrolled, setScrolled] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const systemIsDark = useSyncExternalStore(
    subscribeDarkScheme,
    getDarkSchemeSnapshot,
    getDarkSchemeServerSnapshot
  );

  const navItems = useMemo(() => {
    const items: { href: ActiveRouteId; label: string }[] = [
      { href: "/", label: "Overview" },
      { href: "/work", label: "Work" },
      { href: "/stack", label: "Stack" },
      { href: "/journey", label: "Experience" },
    ];
    if (hasEventsSection || activeRoute === "/field-notes") {
      items.push({ href: "/field-notes", label: "Events" });
    }
    items.push({ href: "/contact", label: "Contact" });
    return items;
  }, [activeRoute, hasEventsSection]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-200",
        scrolled || mobileMenuOpen
          ? "border-b border-hairline bg-elevated backdrop-blur-xl"
          : "border-b border-transparent bg-canvas/70 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-8">
        {/* Studio Brand */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-semibold tracking-tight text-canvas transition-transform duration-200 group-hover:scale-[1.03]">
            {PROFILE.monogram}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold tracking-[-0.015em] text-ink">
              {PROFILE.name}
            </span>
            <span className="hidden lg:inline text-xs text-ink-muted">
              Full-Stack &amp; AI
            </span>
          </div>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const isActive = activeRoute === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center rounded-lg px-3 text-[13px] font-medium transition-colors duration-150",
                  isActive
                    ? "bg-surface-2 text-ink"
                    : "text-ink-secondary hover:bg-surface-2/60 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Search (⌘K), Theme, GitHub, Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command menu (Ctrl+K)"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-hairline bg-surface-1 px-2.5 sm:px-3 text-xs text-ink-secondary transition-colors duration-150 hover:border-strong hover:text-ink cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-ink-muted" />
            <span className="hidden sm:inline">Search</span>
            <kbd
              aria-hidden="true"
              className="hidden sm:inline rounded border border-hairline bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
            >
              ⌘K
            </kbd>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hamdan Ali on GitHub"
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-1 text-ink-secondary transition-colors duration-150 hover:border-strong hover:text-ink"
          >
            <GitHubMark className="h-4 w-4" />
          </a>

          {/* Theme Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-expanded={themeMenuOpen}
              aria-haspopup="dialog"
              aria-label="Appearance settings"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-1 text-ink-secondary transition-colors duration-150 hover:border-strong hover:text-ink cursor-pointer"
            >
              {themeChoice === "dark" ? (
                <Moon className="h-4 w-4" />
              ) : themeChoice === "light" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Monitor className="h-4 w-4" />
              )}
            </button>

            {themeMenuOpen && (
              <>
                <div
                  aria-hidden="true"
                  className="fixed inset-0 z-40"
                  onClick={() => setThemeMenuOpen(false)}
                />
                <div
                  role="dialog"
                  aria-label="Color scheme preference"
                  className="absolute right-0 mt-2 z-50 w-48 rounded-xl border border-hairline bg-surface-1 p-1.5 shadow-xl"
                >
                  {(
                    [
                      {
                        id: "system",
                        label: `System (${systemIsDark ? "Dark" : "Light"})`,
                        icon: Monitor,
                      },
                      { id: "light", label: "Light", icon: Sun },
                      { id: "dark", label: "Dark", icon: Moon },
                    ] as const
                  ).map((opt) => {
                    const Icon = opt.icon;
                    const active = themeChoice === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          onSelectTheme(opt.id);
                          setThemeMenuOpen(false);
                        }}
                        className={cn(
                          "flex h-9 w-full items-center justify-between rounded-lg px-2.5 text-xs font-medium transition-colors cursor-pointer",
                          active
                            ? "bg-surface-2 text-ink"
                            : "text-ink-secondary hover:bg-surface-2/60 hover:text-ink"
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 text-ink-muted" />
                          {opt.label}
                        </span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-1 text-ink-secondary hover:text-ink cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-hairline bg-surface-1 px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = activeRoute === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex h-10 items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-surface-2 text-ink"
                    : "text-ink-secondary hover:bg-surface-2/60 hover:text-ink"
                )}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="pt-2 mt-2 border-t border-hairline flex items-center justify-between px-3 py-1.5 text-xs text-ink-muted">
            <span>{PROFILE.email}</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ink"
            >
              <GitHubMark className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
