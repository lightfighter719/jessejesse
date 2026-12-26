"use client";

import { useEffect, useState } from "react";
import type { CertificationItem } from "@/data/profile";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  ShieldCheckIcon,
} from "./Icons";

interface CredentialModalProps {
  certification: CertificationItem;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function CredentialModal({
  certification,
  onClose,
  onNotify,
}: CredentialModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleCopy = () => {
    navigator.clipboard
      ?.writeText(certification.verifyUrl)
      .then(() => {
        setCopied(true);
        onNotify("Copied Credly verification URL");
        setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => onNotify("Clipboard unavailable"));
  };

  const shortBadgeId = `${certification.badgeId.slice(0, 8)}...${certification.badgeId.slice(-4)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${certification.name} verified credential`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(5, 7, 11, 0.76)", backdropFilter: "blur(5px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border-strong)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between border-b px-4 py-3"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--bg-muted)",
          }}
        >
          <div className="flex items-center gap-2 font-mono text-xs">
            <ShieldCheckIcon className="h-4 w-4" style={{ color: "var(--status)" }} />
            <span style={{ color: "var(--fg)" }}>verify --credential</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close credential inspector"
            className="flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer"
            style={{ color: "var(--fg-subtle)" }}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Badge showcase */}
        <div className="p-5 sm:p-6">
          <div
            className="relative flex flex-col items-center justify-center rounded-xl border px-6 py-6"
            style={{
              borderColor: "var(--border)",
              background:
                "radial-gradient(65% 65% at 50% 45%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, var(--bg-muted) 100%)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={certification.imageUrl}
              alt={`${certification.name} official Credly badge`}
              width={168}
              height={168}
              referrerPolicy="no-referrer"
              className="h-36 w-36 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)] sm:h-40 sm:w-40"
            />
            <span
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
              style={{
                backgroundColor: "var(--status-soft)",
                borderColor: "color-mix(in srgb, var(--status) 35%, transparent)",
                color: "var(--status)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--status)" }}
              />
              Verified via {certification.provider}
            </span>
          </div>

          <div className="mt-5">
            <h3 className="text-lg font-semibold tracking-tight" style={{ color: "var(--fg)" }}>
              {certification.name}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--fg-muted)" }}>
              {certification.summary}
            </p>
          </div>

          {/* Terminal-style metadata */}
          <div
            className="mt-4 grid grid-cols-[84px_1fr] gap-y-1.5 rounded-lg border p-3.5 font-mono text-xs"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-muted)",
            }}
          >
            <span style={{ color: "var(--fg-subtle)" }}>issuer</span>
            <span style={{ color: "var(--fg)" }}>{certification.issuer}</span>

            <span style={{ color: "var(--fg-subtle)" }}>holder</span>
            <span style={{ color: "var(--fg)" }}>Jesse Roper</span>

            <span style={{ color: "var(--fg-subtle)" }}>badge_id</span>
            <span style={{ color: "var(--fg-muted)" }}>{shortBadgeId}</span>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={certification.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              <span>Verify on Credly</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 font-mono text-xs transition-colors cursor-pointer"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-card)",
                color: copied ? "var(--status)" : "var(--fg-muted)",
              }}
            >
              {copied ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  <span>Copy URL</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
