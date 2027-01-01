"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BACKGROUND_MILESTONES,
  CERTIFICATIONS,
  FEATURED_BOOK,
  FIELD_NOTE,
  PILLARS,
  PROFILE,
  STACK_GROUPS,
  type CertificationItem,
} from "@/data/profile";
import { Navbar } from "./Navbar";
import { CommandPalette } from "./CommandPalette";
import { CredentialModal } from "./CredentialModal";
import { BookModal } from "./BookModal";
import { FieldNoteModal } from "./FieldNoteModal";
import { HeroTerminal } from "./HeroTerminal";
import { VisitorSignal } from "./VisitorSignal";
import { ProjectsSection } from "./ProjectsSection";
import { QuickLab } from "./QuickLab";
import { ConnectSection } from "./ConnectSection";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CheckIcon,
  GitHubLogo,
  GlobeIcon,
  LinkedInLogo,
  ShieldCheckIcon,
  XLogo,
} from "./Icons";

export function PersonalSite() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [bookOpen, setBookOpen] = useState(false);
  const [fieldNoteOpen, setFieldNoteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div id="top" className="relative flex min-h-screen flex-col overflow-x-clip bg-arch-grid">
      {/* Subtle top ambient radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px]"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, color-mix(in srgb, var(--accent) 11%, transparent) 0%, transparent 100%)",
        }}
      />

      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="flex-1">
        {/* HERO */}
        <section className="py-10 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-7">
                <div
                  className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-xl border px-3 py-1.5 font-mono text-[11px] leading-snug sm:rounded-full sm:py-1 sm:text-xs"
                  style={{
                    backgroundColor: "var(--status-soft)",
                    borderColor: "color-mix(in srgb, var(--status) 35%, transparent)",
                    color: "var(--status)",
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: "var(--status)" }}
                    />
                    <span>{PROFILE.availability}</span>
                  </span>
                  <span className="hidden sm:inline" style={{ color: "var(--fg-subtle)" }}>
                    ·
                  </span>
                  <span className="pl-4 sm:pl-0" style={{ color: "var(--fg-muted)" }}>
                    {PROFILE.location}
                  </span>
                </div>

                <h1
                  className="mt-5 text-[2.35rem] leading-[1.08] font-bold tracking-tight sm:mt-6 sm:text-5xl lg:text-[3.5rem]"
                  style={{ color: "var(--fg)" }}
                >
                  {PROFILE.name}
                </h1>

                <p
                  className="mt-2.5 font-mono text-[13px] font-medium leading-relaxed sm:mt-3 sm:text-base"
                  style={{ color: "var(--accent)" }}
                >
                  {PROFILE.role}
                </p>

                <p
                  className="mt-4 max-w-2xl text-[15px] leading-relaxed sm:mt-5 sm:text-lg"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {PROFILE.bioShort}
                </p>

                {/* Primary CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                  <a
                    href={PROFILE.socials.x.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="order-1 inline-flex flex-1 items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 sm:flex-none"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-fg)",
                    }}
                  >
                    <XLogo className="h-4 w-4 shrink-0" />
                    <span>{PROFILE.socials.x.handle}</span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                  </a>

                  <a
                    href={PROFILE.socials.linkedin.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="order-4 inline-flex w-full items-center justify-center gap-2.5 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors sm:order-2 sm:w-auto"
                    style={{
                      backgroundColor: "var(--bg-card)",
                      borderColor: "var(--border-strong)",
                      color: "var(--fg)",
                    }}
                  >
                    <LinkedInLogo className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
                    <span>LinkedIn · jrsdevelopments</span>
                    <ArrowUpRightIcon
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--fg-subtle)" }}
                    />
                  </a>

                  <a
                    href={PROFILE.socials.github.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="GitHub profile (@lightfighter719)"
                    title="GitHub (lightfighter719)"
                    className="order-2 inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg border transition-colors sm:order-3 sm:h-10 sm:w-10"
                    style={{
                      backgroundColor: "var(--bg-muted)",
                      borderColor: "var(--border)",
                      color: "var(--fg-muted)",
                    }}
                  >
                    <GitHubLogo className="h-4 w-4" />
                  </a>

                  <a
                    href={PROFILE.socials.hub.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Resume at me.jessejesse.com"
                    title="Resume (me.jessejesse.com)"
                    className="order-3 inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg border transition-colors sm:order-4 sm:h-10 sm:w-10"
                    style={{
                      backgroundColor: "var(--bg-muted)",
                      borderColor: "var(--border)",
                      color: "var(--fg-muted)",
                    }}
                  >
                    <GlobeIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <HeroTerminal
                  onNotify={notify}
                  onInspectCert={() => setActiveCert(CERTIFICATIONS[0])}
                  onOpenFieldNote={() => setFieldNoteOpen(true)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT & BACKGROUND */}
        <section
          id="about"
          className="scroll-mt-20 border-t py-14 sm:py-24"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 sm:gap-12 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <p
                  className="font-mono text-xs font-medium tracking-widest uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  01 / About
                </p>
                <h2
                  className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                  style={{ color: "var(--fg)" }}
                >
                  From Network Infrastructure to Full-Stack Web Craft
                </h2>
                <div
                  className="mt-5 space-y-4 text-sm leading-relaxed sm:text-base"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {PROFILE.bioExtended.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>

                {/* Subtle Author / Book Checkout Card */}
                <div className="card-surface mt-7 rounded-xl p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest"
                      style={{ color: "var(--fg-subtle)" }}
                    >
                      <BookOpenIcon className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                      <span>My Book</span>
                    </span>
                    <span
                      className="font-mono text-xs font-semibold"
                      style={{ color: "var(--accent)" }}
                    >
                      {FEATURED_BOOK.price}
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-start gap-3.5">
                    <button
                      type="button"
                      onClick={() => setBookOpen(true)}
                      aria-label={`Preview ${FEATURED_BOOK.title}`}
                      className="shrink-0 overflow-hidden rounded-md border transition-transform duration-150 hover:scale-[1.03] cursor-pointer"
                      style={{ borderColor: "var(--border-strong)" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={FEATURED_BOOK.coverUrl}
                        alt={`${FEATURED_BOOK.title} cover`}
                        width={52}
                        height={68}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-[68px] w-[52px] object-cover"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => setBookOpen(true)}
                        className="text-left text-sm font-semibold leading-snug transition-colors hover:underline cursor-pointer"
                        style={{ color: "var(--fg)" }}
                      >
                        {FEATURED_BOOK.title}
                      </button>
                      <p
                        className="mt-1 line-clamp-2 text-xs leading-relaxed"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        {FEATURED_BOOK.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span className="font-mono text-[11px]" style={{ color: "var(--fg-subtle)" }}>
                      eBook · Stripe Checkout
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setBookOpen(true)}
                        className="rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg-muted)",
                          color: "var(--fg-muted)",
                        }}
                      >
                        Details
                      </button>
                      <a
                        href={FEATURED_BOOK.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-opacity hover:opacity-90"
                        style={{
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-fg)",
                        }}
                      >
                        <span>Buy</span>
                        <ArrowUpRightIcon className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  {PILLARS.map((pillar) => (
                    <div key={pillar.code} className="card-surface rounded-xl p-5">
                      <span
                        className="font-mono text-xs font-semibold"
                        style={{ color: "var(--accent)" }}
                      >
                        {pillar.code}
                      </span>
                      <h3
                        className="mt-2 text-base font-semibold"
                        style={{ color: "var(--fg)" }}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className="mt-1.5 text-sm leading-relaxed"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Compact Milestones Strip */}
                <div className="card-surface mt-5 rounded-xl p-5">
                  <p
                    className="font-mono text-[11px] font-semibold uppercase tracking-widest"
                    style={{ color: "var(--fg-subtle)" }}
                  >
                    Background Highlights
                  </p>
                  <div className="mt-4 divide-y" style={{ borderColor: "var(--border)" }}>
                    {BACKGROUND_MILESTONES.map((item) => (
                      <div
                        key={item.role}
                        className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[110px_1fr]"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <span
                          className="font-mono text-xs"
                          style={{ color: "var(--accent)" }}
                        >
                          {item.period}
                        </span>
                        <div>
                          <p className="text-sm font-semibold" style={{ color: "var(--fg)" }}>
                            <span>{item.role}</span>
                            <span
                              className="mt-0.5 block font-mono text-xs font-normal sm:mt-0 sm:inline sm:font-sans sm:text-sm"
                              style={{ color: "var(--fg-subtle)" }}
                            >
                              <span className="hidden sm:inline"> · </span>
                              {item.org}
                            </span>
                          </p>
                          <p className="mt-1 text-xs leading-relaxed sm:mt-0.5" style={{ color: "var(--fg-muted)" }}>
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* Verified Credential Row */}
                    {CERTIFICATIONS.map((cert) => (
                      <div
                        key={cert.id}
                        className="grid gap-2 pt-3.5 sm:grid-cols-[110px_1fr] sm:items-center"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <span
                          className="inline-flex items-center gap-1.5 font-mono text-xs"
                          style={{ color: "var(--status)" }}
                        >
                          <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>Verified</span>
                        </span>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setActiveCert(cert)}
                            className="group flex min-w-0 items-center gap-3 text-left cursor-pointer"
                          >
                            <span
                              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border p-1 transition-transform duration-150 group-hover:scale-105"
                              style={{
                                borderColor: "var(--border-strong)",
                                backgroundColor: "var(--bg-muted)",
                              }}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={cert.imageUrl}
                                alt={`${cert.name} badge`}
                                width={36}
                                height={36}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className="h-9 w-9 object-contain"
                              />
                            </span>
                            <span className="min-w-0">
                              <span
                                className="block text-sm font-semibold transition-colors group-hover:underline"
                                style={{ color: "var(--fg)" }}
                              >
                                {cert.name}
                              </span>
                              <span
                                className="block font-mono text-[11px]"
                                style={{ color: "var(--fg-subtle)" }}
                              >
                                {cert.issuer} · {cert.provider} Verified
                              </span>
                            </span>
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setActiveCert(cert)}
                              className="rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer"
                              style={{
                                borderColor: "var(--border)",
                                backgroundColor: "var(--bg-muted)",
                                color: "var(--fg-muted)",
                              }}
                            >
                              Inspect
                            </button>
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-opacity hover:opacity-80"
                              style={{
                                borderColor: "color-mix(in srgb, var(--accent) 40%, transparent)",
                                backgroundColor: "var(--accent-soft)",
                                color: "var(--accent)",
                              }}
                            >
                              <span>Credly</span>
                              <ArrowUpRightIcon className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Workers KV Visitor Signal (Likes & Notes) */}
            <VisitorSignal onNotify={notify} />
          </div>
        </section>

        {/* PROJECTS */}
        <ProjectsSection onOpenFieldNote={() => setFieldNoteOpen(true)} />

        {/* INTERACTIVE MICRO-LAB */}
        <QuickLab onNotify={notify} />

        {/* TECH STACK */}
        <section
          id="stack"
          className="scroll-mt-20 border-t py-14 sm:py-24"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p
              className="font-mono text-xs font-medium tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              04 / Toolbox
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--fg)" }}
            >
              Stack &amp; Core Capabilities
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STACK_GROUPS.map((group) => (
                <div key={group.code} className="card-surface rounded-xl p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold" style={{ color: "var(--fg)" }}>
                      {group.label}
                    </h3>
                    <span
                      className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      {group.code}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 font-mono text-xs"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        <span
                          className="h-1 w-1 rounded-full"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONNECT */}
        <ConnectSection onNotify={notify} />
      </main>

      {/* FOOTER */}
      <footer className="border-t py-8" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center font-mono sm:justify-start sm:text-left"
            style={{ color: "var(--fg-subtle)" }}
          >
            <span style={{ color: "var(--fg)" }}>{PROFILE.name}</span>
            <span>·</span>
            <span>{PROFILE.brand}</span>
            <span className="hidden sm:inline">·</span>
            <span className="w-full sm:w-auto">Built with Next.js &amp; Tailwind</span>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-4 font-mono"
            style={{ color: "var(--fg-subtle)" }}
          >
            <a
              href={PROFILE.socials.x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:underline"
              style={{ color: "var(--fg-muted)" }}
            >
              @Lightfighter719
            </a>
            <a
              href={PROFILE.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:underline"
              style={{ color: "var(--fg-muted)" }}
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setBookOpen(true)}
              className="transition-colors hover:underline cursor-pointer"
              style={{ color: "var(--fg-muted)" }}
            >
              Book
            </button>
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden rounded border px-2 py-0.5 transition-colors sm:inline-block cursor-pointer"
              style={{
                borderColor: "var(--border)",
                color: "var(--fg-muted)",
              }}
            >
              ⌘K
            </button>
            <a
              href="#top"
              className="transition-colors hover:underline"
              style={{ color: "var(--fg-muted)" }}
            >
              Top ↑
            </a>
          </div>
        </div>
      </footer>

      {commandOpen && (
        <CommandPalette
          onClose={() => setCommandOpen(false)}
          onNotify={notify}
          onInspectCert={() => setActiveCert(CERTIFICATIONS[0])}
          onOpenBook={() => setBookOpen(true)}
          onOpenFieldNote={() => setFieldNoteOpen(true)}
        />
      )}

      {activeCert && (
        <CredentialModal
          certification={activeCert}
          onClose={() => setActiveCert(null)}
          onNotify={notify}
        />
      )}

      {bookOpen && (
        <BookModal
          book={FEATURED_BOOK}
          onClose={() => setBookOpen(false)}
          onNotify={notify}
        />
      )}

      {fieldNoteOpen && (
        <FieldNoteModal
          note={FIELD_NOTE}
          onClose={() => setFieldNoteOpen(false)}
          onNotify={notify}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs shadow-lg"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "color-mix(in srgb, var(--status) 45%, transparent)",
            color: "var(--fg)",
          }}
        >
          <CheckIcon className="h-3.5 w-3.5" style={{ color: "var(--status)" }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
