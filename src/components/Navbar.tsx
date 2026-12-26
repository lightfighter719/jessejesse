"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import { useTheme } from "./ThemeProvider";
import { CloseIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon } from "./Icons";

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#lab", label: "Quick Lab" },
  { href: "#stack", label: "Stack" },
  { href: "#connect", label: "Connect" },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg) 82%, transparent)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-md border font-mono text-xs font-bold tracking-wider transition-colors"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "color-mix(in srgb, var(--accent) 40%, transparent)",
              color: "var(--accent)",
            }}
          >
            {PROFILE.monogram}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold" style={{ color: "var(--fg)" }}>
              {PROFILE.name}
            </span>
            <span
              className="mt-0.5 font-mono text-[10px] tracking-widest uppercase"
              style={{ color: "var(--fg-subtle)" }}
            >
              {PROFILE.callsign}
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:opacity-100"
              style={{ color: "var(--fg-muted)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick command menu"
            className="flex h-9 w-9 items-center justify-center gap-2 rounded-md border text-xs font-medium transition-colors cursor-pointer sm:h-auto sm:w-auto sm:px-2.5 sm:py-1.5"
            style={{
              backgroundColor: "var(--bg-muted)",
              borderColor: "var(--border)",
              color: "var(--fg-muted)",
            }}
          >
            <SearchIcon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            <span className="hidden sm:inline">Quick jump</span>
            <kbd
              className="hidden rounded border px-1.5 py-0.5 font-mono text-[10px] sm:inline-block"
              style={{
                borderColor: "var(--border)",
                color: "var(--fg-subtle)",
              }}
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer sm:h-8 sm:w-8"
            style={{
              backgroundColor: "var(--bg-muted)",
              borderColor: "var(--border)",
              color: "var(--fg-muted)",
            }}
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-md border md:hidden cursor-pointer"
            style={{
              backgroundColor: "var(--bg-muted)",
              borderColor: "var(--border)",
              color: "var(--fg-muted)",
            }}
          >
            {mobileOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-3 md:hidden"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border)",
          }}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium"
                style={{ color: "var(--fg-muted)" }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
