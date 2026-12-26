"use client";

import { useEffect, useState } from "react";
import type { BookItem } from "@/data/profile";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  LockIcon,
} from "./Icons";

interface BookModalProps {
  book: BookItem;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function BookModal({ book, onClose, onNotify }: BookModalProps) {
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
      ?.writeText(book.checkoutUrl)
      .then(() => {
        setCopied(true);
        onNotify("Copied Stripe checkout link");
        setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => onNotify("Clipboard unavailable"));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${book.title} checkout`}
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
            <BookOpenIcon className="h-4 w-4" style={{ color: "var(--accent)" }} />
            <span style={{ color: "var(--fg)" }}>checkout --ebook</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close book checkout"
            className="flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer"
            style={{ color: "var(--fg-subtle)" }}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Cover & details */}
        <div className="p-5 sm:p-6">
          <div
            className="flex flex-col items-center justify-center rounded-xl border px-6 py-5"
            style={{
              borderColor: "var(--border)",
              background:
                "radial-gradient(65% 65% at 50% 45%, color-mix(in srgb, var(--accent) 11%, transparent) 0%, var(--bg-muted) 100%)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              width={136}
              height={180}
              referrerPolicy="no-referrer"
              className="h-44 w-auto rounded-md border object-cover shadow-xl"
              style={{ borderColor: "var(--border-strong)" }}
            />
            <span
              className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-card)",
                color: "var(--fg-muted)",
              }}
            >
              {book.format}
            </span>
          </div>

          <div className="mt-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight" style={{ color: "var(--fg)" }}>
                {book.title}
              </h3>
              <span
                className="shrink-0 font-mono text-base font-bold"
                style={{ color: "var(--accent)" }}
              >
                {book.price}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--fg-muted)" }}>
              {book.description}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={book.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              <span>Checkout on Stripe</span>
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
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          <p
            className="mt-3.5 flex items-center justify-center gap-1.5 font-mono text-[11px]"
            style={{ color: "var(--fg-subtle)" }}
          >
            <LockIcon className="h-3 w-3" />
            <span>Secure one-time checkout via Stripe · Instant delivery</span>
          </p>
        </div>
      </div>
    </div>
  );
}
