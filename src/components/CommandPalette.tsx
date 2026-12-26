"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CERTIFICATIONS, FEATURED_BOOK, PROFILE } from "@/data/profile";
import { useTheme } from "./ThemeProvider";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CloseIcon,
  CopyIcon,
  GitHubLogo,
  GlobeIcon,
  LinkedInLogo,
  MoonIcon,
  SearchIcon,
  ShieldCheckIcon,
  SunIcon,
  TerminalIcon,
  XLogo,
} from "./Icons";

interface CommandPaletteProps {
  onClose: () => void;
  onNotify: (msg: string) => void;
  onInspectCert: () => void;
  onOpenBook: () => void;
  onOpenFieldNote: () => void;
}

interface CommandItem {
  id: string;
  group: "Connect" | "Navigate" | "Actions";
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  onClose,
  onNotify,
  onInspectCert,
  onOpenBook,
  onOpenFieldNote,
}: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(() => {
    const copy = async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        onNotify(`Copied ${label}`);
      } catch {
        onNotify(value);
      }
      onClose();
    };

    const jump = (hash: string) => {
      onClose();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    };

    const visit = (url: string) => {
      window.open(url, "_blank", "noopener,noreferrer");
      onClose();
    };

    return [
      {
        id: "open-x",
        group: "Connect",
        label: "Open X (@Lightfighter719)",
        hint: "x.com/Lightfighter719",
        keywords: "twitter x social lightfighter719",
        icon: <XLogo className="h-4 w-4" />,
        run: () => visit(PROFILE.socials.x.url),
      },
      {
        id: "open-linkedin",
        group: "Connect",
        label: "Open LinkedIn (jrsdevelopments)",
        hint: "linkedin.com/in/jrsdevelopments",
        keywords: "linkedin resume career jrsdevelopments work",
        icon: <LinkedInLogo className="h-4 w-4" />,
        run: () => visit(PROFILE.socials.linkedin.url),
      },
      {
        id: "open-github",
        group: "Connect",
        label: "Open GitHub (lightfighter719)",
        hint: "github.com/lightfighter719",
        keywords: "github code repos lightfighter719",
        icon: <GitHubLogo className="h-4 w-4" />,
        run: () => visit(PROFILE.socials.github.url),
      },
      {
        id: "open-hub",
        group: "Connect",
        label: "Open Resume (me.jessejesse.com)",
        hint: "me.jessejesse.com",
        keywords: "website resume cv portfolio me.jessejesse.com",
        icon: <GlobeIcon className="h-4 w-4" />,
        run: () => visit(PROFILE.socials.hub.url),
      },
      {
        id: "open-doodle",
        group: "Connect",
        label: "Sketch on Doodle Wall",
        hint: "doodle.jessejesse.com",
        keywords: "doodle draw sketch anonymous canvas fun",
        icon: <ArrowUpRightIcon className="h-4 w-4" />,
        run: () => visit("https://doodle.jessejesse.com"),
      },
      {
        id: "open-git-worker",
        group: "Connect",
        label: "GitHub Search API Worker",
        hint: "git.jessejesse.workers.dev",
        keywords: "git github search api worker cloudflare",
        icon: <GitHubLogo className="h-4 w-4" />,
        run: () => visit("https://git.jessejesse.workers.dev"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "Jump to About & Background",
        hint: "#about",
        keywords: "about bio background veteran ctu",
        icon: <ArrowUpRightIcon className="h-4 w-4" />,
        run: () => jump("#about"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Jump to Selected Work",
        hint: "#projects",
        keywords: "projects work apps cloudflare retro",
        icon: <ArrowUpRightIcon className="h-4 w-4" />,
        run: () => jump("#projects"),
      },
      {
        id: "nav-lab",
        group: "Navigate",
        label: "Jump to Quick Lab (CIDR & Base64)",
        hint: "#lab",
        keywords: "lab subnet cidr base64 tool calculator",
        icon: <TerminalIcon className="h-4 w-4" />,
        run: () => jump("#lab"),
      },
      {
        id: "nav-stack",
        group: "Navigate",
        label: "Jump to Tech Stack",
        hint: "#stack",
        keywords: "stack skills nextjs tailwind networking",
        icon: <ArrowUpRightIcon className="h-4 w-4" />,
        run: () => jump("#stack"),
      },
      {
        id: "open-cert",
        group: "Actions",
        label: `Inspect ${CERTIFICATIONS[0].name} Credential`,
        hint: "Verified · Credly",
        keywords: "comptia tech+ cert certification badge credly verified",
        icon: <ShieldCheckIcon className="h-4 w-4" />,
        run: () => {
          onClose();
          onInspectCert();
        },
      },
      {
        id: "open-field-note",
        group: "Actions",
        label: "Field Note — Home Base 719",
        hint: "Dropbox · Article",
        keywords: "dropbox photo article field note colorado 719 home",
        icon: <TerminalIcon className="h-4 w-4" />,
        run: () => {
          onClose();
          onOpenFieldNote();
        },
      },
      {
        id: "open-book",
        group: "Actions",
        label: `Book — ${FEATURED_BOOK.title}`,
        hint: `${FEATURED_BOOK.price} · Stripe`,
        keywords: "book ebook veteran benefits stripe buy checkout",
        icon: <BookOpenIcon className="h-4 w-4" />,
        run: () => {
          onClose();
          onOpenBook();
        },
      },
      {
        id: "copy-x",
        group: "Actions",
        label: "Copy X Handle (@Lightfighter719)",
        hint: "Clipboard",
        keywords: "copy handle x twitter lightfighter",
        icon: <CopyIcon className="h-4 w-4" />,
        run: () => void copy(PROFILE.socials.x.handle, "@Lightfighter719"),
      },
      {
        id: "copy-linkedin",
        group: "Actions",
        label: "Copy LinkedIn URL",
        hint: "Clipboard",
        keywords: "copy linkedin url jrsdevelopments",
        icon: <CopyIcon className="h-4 w-4" />,
        run: () => void copy(PROFILE.socials.linkedin.url, "LinkedIn URL"),
      },
      {
        id: "toggle-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        hint: "Appearance",
        keywords: "theme dark light mode appearance",
        icon: theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />,
        run: () => {
          toggleTheme();
          onNotify(`Switched to ${theme === "dark" ? "light" : "dark"} mode`);
          onClose();
        },
      },
    ];
  }, [onClose, onInspectCert, onNotify, onOpenBook, onOpenFieldNote, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command menu"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      style={{ backgroundColor: "rgba(5, 7, 11, 0.72)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border-strong)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: "var(--border)" }}
        >
          <SearchIcon className="h-4 w-4 shrink-0" style={{ color: "var(--fg-subtle)" }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, open X / LinkedIn, or run action..."
            className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
            style={{ color: "var(--fg)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="rounded p-1 cursor-pointer"
            style={{ color: "var(--fg-subtle)" }}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p
              className="px-3 py-8 text-center font-mono text-xs"
              style={{ color: "var(--fg-subtle)" }}
            >
              No matching commands for &ldquo;{query}&rdquo;
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? "var(--accent-soft)" : "transparent",
                        color: active ? "var(--fg)" : "var(--fg-muted)",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <span style={{ color: active ? "var(--accent)" : "var(--fg-subtle)" }}>
                          {item.icon}
                        </span>
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span
                        className="font-mono text-[11px]"
                        style={{ color: "var(--fg-subtle)" }}
                      >
                        {item.hint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2 font-mono text-[11px]"
          style={{
            borderColor: "var(--border)",
            color: "var(--fg-subtle)",
            backgroundColor: "var(--bg-muted)",
          }}
        >
          <span>↑↓ Navigate · ↵ Run · Esc Close</span>
          <span>JR // 719</span>
        </div>
      </div>
    </div>
  );
}
