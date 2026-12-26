"use client";

import { useState } from "react";
import { CERTIFICATIONS, PROFILE } from "@/data/profile";
import { CheckIcon, CopyIcon, ShieldCheckIcon, TerminalIcon } from "./Icons";

type TabId = "whoami" | "stack" | "connect";

interface HeroTerminalProps {
  onNotify: (msg: string) => void;
  onInspectCert?: () => void;
  onOpenFieldNote?: () => void;
}

export function HeroTerminal({
  onNotify,
  onInspectCert,
  onOpenFieldNote,
}: HeroTerminalProps) {
  const [tab, setTab] = useState<TabId>("whoami");
  const [copied, setCopied] = useState(false);

  const copyContent = () => {
    const snippets: Record<TabId, string> = {
      whoami: `Jesse Roper — ${PROFILE.role}\nLocation: ${PROFILE.location}\nX: ${PROFILE.socials.x.url}\nLinkedIn: ${PROFILE.socials.linkedin.url}`,
      stack: JSON.stringify(
        {
          frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
          edge: ["Cloudflare Workers", "Cloudflare DNS", "Vercel"],
          networking: ["TCP/IP", "Subnetting", "Infrastructure"],
        },
        null,
        2,
      ),
      connect: `open ${PROFILE.socials.x.url}\nopen ${PROFILE.socials.linkedin.url}`,
    };
    navigator.clipboard
      ?.writeText(snippets[tab])
      .then(() => {
        setCopied(true);
        onNotify(`Copied ${tab} snippet`);
        setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => onNotify("Copy unavailable in this browser"));
  };

  return (
    <div className="card-surface min-w-0 overflow-hidden rounded-xl">
      {/* Window chrome */}
      <div
        className="flex flex-col gap-2 border-b px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg-muted)",
        }}
      >
        <div className="flex min-w-0 items-center justify-between gap-2 sm:justify-start">
          <div className="flex min-w-0 items-center gap-2">
            <TerminalIcon className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent)" }} />
            <span
              className="truncate font-mono text-xs font-medium"
              style={{ color: "var(--fg-muted)" }}
            >
              jesse@jessejesse:~
            </span>
          </div>

          <button
            type="button"
            onClick={copyContent}
            aria-label="Copy terminal snippet"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded transition-colors sm:hidden cursor-pointer"
            style={{ color: copied ? "var(--status)" : "var(--fg-subtle)" }}
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
          </button>
        </div>

        <div className="flex items-center gap-1">
          {(
            [
              { id: "whoami", label: "whoami" },
              { id: "stack", label: "stack.json" },
              { id: "connect", label: "links.sh" },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="rounded px-2.5 py-1 font-mono text-[11px] transition-colors sm:px-2 cursor-pointer"
                style={{
                  backgroundColor: active ? "var(--accent-soft)" : "transparent",
                  color: active ? "var(--accent)" : "var(--fg-subtle)",
                }}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={copyContent}
            aria-label="Copy terminal snippet"
            className="ml-1 hidden h-6 w-6 items-center justify-center rounded transition-colors sm:flex cursor-pointer"
            style={{ color: copied ? "var(--status)" : "var(--fg-subtle)" }}
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="overflow-x-auto p-4 font-mono text-xs leading-6 sm:p-5 sm:text-[13px]">
        {tab === "whoami" && (
          <div className="space-y-3">
            <p style={{ color: "var(--fg-subtle)" }}>
              <span style={{ color: "var(--accent)" }}>$</span> whoami --verbose
            </p>
            <div className="grid grid-cols-[74px_minmax(0,1fr)] gap-x-2 gap-y-1.5 text-xs sm:grid-cols-[96px_minmax(0,1fr)] sm:text-[13px]">
              <span style={{ color: "var(--fg-subtle)" }}>name</span>
              <span style={{ color: "var(--fg)" }}>{PROFILE.name}</span>

              <span style={{ color: "var(--fg-subtle)" }}>org</span>
              <span style={{ color: "var(--fg)" }}>{PROFILE.brand}</span>

              <span style={{ color: "var(--fg-subtle)" }}>region</span>
              <button
                type="button"
                onClick={onOpenFieldNote}
                className="w-fit text-left underline decoration-dotted underline-offset-4 transition-opacity hover:opacity-80 cursor-pointer"
                style={{ color: "var(--fg)" }}
              >
                {PROFILE.location}
              </button>

              <span style={{ color: "var(--fg-subtle)" }}>focus</span>
              <span style={{ color: "var(--fg)" }}>Next.js · Edge · Networking</span>

              <span style={{ color: "var(--fg-subtle)" }}>x.com</span>
              <a
                href={PROFILE.socials.x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: "var(--accent)" }}
              >
                {PROFILE.socials.x.handle}
              </a>

              <span style={{ color: "var(--fg-subtle)" }}>linkedin</span>
              <a
                href={PROFILE.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: "var(--accent)" }}
              >
                {PROFILE.socials.linkedin.handle}
              </a>

              <span style={{ color: "var(--fg-subtle)" }}>certs</span>
              <button
                type="button"
                onClick={onInspectCert}
                className="inline-flex w-fit items-center gap-1.5 text-left underline decoration-dotted underline-offset-4 transition-opacity hover:opacity-80 cursor-pointer"
                style={{ color: "var(--fg)" }}
              >
                <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--status)" }} />
                <span>{CERTIFICATIONS[0].shortName}</span>
              </button>

              <span style={{ color: "var(--fg-subtle)" }}>status</span>
              <span className="inline-flex items-center gap-1.5" style={{ color: "var(--status)" }}>
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--status)" }}
                />
                online · shipping
              </span>
            </div>
          </div>
        )}

        {tab === "stack" && (
          <div className="space-y-2">
            <p style={{ color: "var(--fg-subtle)" }}>
              <span style={{ color: "var(--accent)" }}>$</span> cat stack.json
            </p>
            <pre className="overflow-x-auto whitespace-pre-wrap break-words text-xs leading-6" style={{ color: "var(--fg-muted)" }}>
              <code>{`{
  "runtime": ["Next.js", "React 19", "TypeScript"],
  "styling": "Tailwind CSS",
  "edge": ["Cloudflare Workers", "Cloudflare DNS"],
  "deploy": ["Vercel", "Firebase"],
  "infra": ["TCP/IP", "Routing", "Security"]
}`}</code>
            </pre>
          </div>
        )}

        {tab === "connect" && (
          <div className="space-y-2.5">
            <p style={{ color: "var(--fg-subtle)" }}>
              <span style={{ color: "var(--accent)" }}>$</span> ./links.sh --list
            </p>
            <ul className="space-y-2 text-xs">
              {[
                { key: "X", label: "@Lightfighter719", href: PROFILE.socials.x.url },
                {
                  key: "IN",
                  label: "linkedin.com/in/jrsdevelopments",
                  href: PROFILE.socials.linkedin.url,
                },
                { key: "GH", label: "github.com/lightfighter719", href: PROFILE.socials.github.url },
                { key: "CV", label: "me.jessejesse.com", href: PROFILE.socials.hub.url },
              ].map((link) => (
                <li key={link.key} className="flex items-center gap-3">
                  <span
                    className="inline-block w-10 rounded px-1.5 py-0.5 text-center text-[10px] font-bold"
                    style={{
                      backgroundColor: "var(--bg-muted)",
                      color: "var(--fg-subtle)",
                    }}
                  >
                    {link.key}
                  </span>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate underline decoration-dotted underline-offset-4 transition-opacity hover:opacity-80"
                    style={{ color: "var(--fg)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
