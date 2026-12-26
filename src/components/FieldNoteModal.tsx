"use client";

import { useEffect, useState } from "react";
import type { FieldNoteItem } from "@/data/profile";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  TerminalIcon,
} from "./Icons";

interface FieldNoteModalProps {
  note: FieldNoteItem;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function FieldNoteModal({ note, onClose, onNotify }: FieldNoteModalProps) {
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
      ?.writeText(note.dropboxUrl)
      .then(() => {
        setCopied(true);
        onNotify("Copied Dropbox link");
        setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => onNotify("Clipboard unavailable"));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={note.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(5, 7, 11, 0.76)", backdropFilter: "blur(5px)" }}
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border-strong)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div
          className="flex shrink-0 items-center justify-between border-b px-4 py-3"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--bg-muted)",
          }}
        >
          <div className="flex items-center gap-2 font-mono text-xs">
            <TerminalIcon className="h-4 w-4" style={{ color: "var(--accent)" }} />
            <span style={{ color: "var(--fg)" }}>cat field-note.md</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close field note"
            className="flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer"
            style={{ color: "var(--fg-subtle)" }}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-5 sm:p-6">
          <div
            className="relative overflow-hidden rounded-xl border"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-muted)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={note.imageUrl}
              alt="Home base in Colorado Springs — hosted on Dropbox"
              width={640}
              height={400}
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover"
            />
            <span
              className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md"
              style={{
                backgroundColor: "rgba(9, 11, 15, 0.74)",
                borderColor: "rgba(255, 255, 255, 0.16)",
                color: "#f3f5f8",
              }}
            >
              Dropbox · {note.fileName} · {note.fileSize}
            </span>
          </div>

          <div className="mt-5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span style={{ color: "var(--accent)" }}>{note.eyebrow}</span>
              <span style={{ color: "var(--fg-subtle)" }}>·</span>
              <span style={{ color: "var(--fg-subtle)" }}>{note.readTime}</span>
            </div>

            <h3
              className="mt-1.5 text-lg font-semibold tracking-tight sm:text-xl"
              style={{ color: "var(--fg)" }}
            >
              {note.title}
            </h3>

            <div
              className="mt-3.5 space-y-3 text-xs leading-relaxed sm:text-sm"
              style={{ color: "var(--fg-muted)" }}
            >
              {note.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col gap-2.5 border-t pt-4 sm:flex-row"
            style={{ borderColor: "var(--border)" }}
          >
            <a
              href={note.dropboxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              <span>Open Photo in Dropbox</span>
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
        </div>
      </div>
    </div>
  );
}
