"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubLogo,
  GlobeIcon,
  LinkedInLogo,
  XLogo,
} from "./Icons";

interface ConnectSectionProps {
  onNotify: (msg: string) => void;
}

export function ConnectSection({ onNotify }: ConnectSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string, label: string) => {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopiedId(id);
        onNotify(`Copied ${label}`);
        setTimeout(() => setCopiedId(null), 1600);
      })
      .catch(() => onNotify("Clipboard unavailable"));
  };

  const primaryChannels = [
    {
      id: "x",
      name: PROFILE.socials.x.name,
      handle: PROFILE.socials.x.handle,
      url: PROFILE.socials.x.url,
      copyValue: PROFILE.socials.x.handle,
      copyLabel: "@Lightfighter719",
      description: PROFILE.socials.x.description,
      icon: <XLogo className="h-5 w-5" />,
      cta: "Follow on X",
    },
    {
      id: "linkedin",
      name: PROFILE.socials.linkedin.name,
      handle: PROFILE.socials.linkedin.handle,
      url: PROFILE.socials.linkedin.url,
      copyValue: PROFILE.socials.linkedin.url,
      copyLabel: "LinkedIn profile URL",
      description: PROFILE.socials.linkedin.description,
      icon: <LinkedInLogo className="h-5 w-5" />,
      cta: "Connect on LinkedIn",
    },
  ];

  const secondaryChannels = [
    {
      id: "github",
      name: PROFILE.socials.github.name,
      handle: PROFILE.socials.github.handle,
      url: PROFILE.socials.github.url,
      description: PROFILE.socials.github.description,
      icon: <GitHubLogo className="h-4 w-4" />,
    },
    {
      id: "hub",
      name: PROFILE.socials.hub.name,
      handle: PROFILE.socials.hub.handle,
      url: PROFILE.socials.hub.url,
      description: PROFILE.socials.hub.description,
      icon: <GlobeIcon className="h-4 w-4" />,
    },
  ];

  return (
    <section
      id="connect"
      className="scroll-mt-20 border-t py-14 sm:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs font-medium tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            05 / Connect
          </p>
          <h2
            className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: "var(--fg)" }}
          >
            Let&rsquo;s Talk Shop, Code, or Infrastructure
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--fg-muted)" }}>
            The fastest ways to reach me are on X and LinkedIn. Always happy to connect with fellow
            engineers, builders, and veterans.
          </p>
        </div>

        {/* Primary featured cards for X and LinkedIn */}
        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2">
          {primaryChannels.map((channel) => (
            <div
              key={channel.id}
              className="card-interactive flex min-w-0 flex-col justify-between rounded-xl p-5 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "color-mix(in srgb, var(--accent) 35%, transparent)",
                        color: "var(--accent)",
                      }}
                    >
                      {channel.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold" style={{ color: "var(--fg)" }}>
                        {channel.name}
                      </h3>
                      <p className="truncate font-mono text-xs" style={{ color: "var(--accent)" }}>
                        {channel.handle}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(channel.id, channel.copyValue, channel.copyLabel)}
                    aria-label={`Copy ${channel.copyLabel}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-muted)",
                      color: copiedId === channel.id ? "var(--status)" : "var(--fg-muted)",
                    }}
                  >
                    {copiedId === channel.id ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {channel.description}
                </p>
              </div>

              <div
                className="mt-5 flex flex-col gap-3 border-t pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                style={{ borderColor: "var(--border)" }}
              >
                <span
                  className="truncate font-mono text-xs"
                  style={{ color: "var(--fg-subtle)" }}
                >
                  {channel.url.replace(/^https?:\/\/(www\.)?/, "")}
                </span>
                <a
                  href={channel.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-md px-3.5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 sm:w-auto sm:py-2"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  <span>{channel.cta}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary links */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {secondaryChannels.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="me noopener noreferrer"
              className="card-interactive flex min-w-0 items-center justify-between gap-3 rounded-xl px-4 py-4 sm:gap-4 sm:px-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-muted)",
                    color: "var(--fg)",
                  }}
                >
                  {channel.icon}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold" style={{ color: "var(--fg)" }}>
                    {channel.name}{" "}
                    <span className="font-mono text-xs font-normal" style={{ color: "var(--fg-subtle)" }}>
                      · {channel.handle}
                    </span>
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs sm:mt-0 sm:line-clamp-none sm:truncate" style={{ color: "var(--fg-muted)" }}>
                    {channel.description}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon
                className="h-4 w-4 shrink-0"
                style={{ color: "var(--fg-subtle)" }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
