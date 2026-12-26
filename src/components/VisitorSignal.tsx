"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon, HeartIcon, MessageSquareIcon } from "./Icons";

interface GuestNote {
  id: string;
  name: string;
  handle?: string;
  message: string;
  createdAt: string;
}

interface VisitorSignalProps {
  onNotify: (msg: string) => void;
}

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return "just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 604800) return `${Math.floor(diffSec / 86400)}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function VisitorSignal({ onNotify }: VisitorSignalProps) {
  const [likes, setLikes] = useState<number | null>(null);
  const [notes, setNotes] = useState<GuestNote[]>([]);
  const [likedLocally, setLikedLocally] = useState(false);
  const [liking, setLiking] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/guestbook", { cache: "no-store" })
      .then(async (res): Promise<{ likes?: number; notes?: GuestNote[] } | null> => {
        if (!res.ok) return null;

        const data: unknown = await res.json();

        if (!data || typeof data !== "object" || Array.isArray(data)) {
          return null;
        }

        return data as { likes?: number; notes?: GuestNote[] };
      })
      .then((data) => {
        if (cancelled) return;
        try {
          if (window.localStorage.getItem("jr-liked") === "1") {
            setLikedLocally(true);
          }
        } catch {
          // Ignore storage access issues
        }
        if (!data) return;
        if (typeof data.likes === "number") setLikes(data.likes);
        if (Array.isArray(data.notes)) setNotes(data.notes);
      })
      .catch(() => {
        if (!cancelled) setLikes(0);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLike = async () => {
    if (liking) return;
    if (likedLocally) {
      onNotify("Already logged your like — thanks!");
      return;
    }

    setLiking(true);
    const optimistic = (likes ?? 0) + 1;
    setLikes(optimistic);
    setLikedLocally(true);

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like" }),
      });
      const data = (await res.json()) as { likes?: number; error?: string };
      if (!res.ok) {
        setLikedLocally(false);
        if (typeof data.likes === "number") setLikes(data.likes);
        onNotify(data.error ?? "Couldn't save like");
        return;
      }
      if (typeof data.likes === "number") setLikes(data.likes);
      try {
        window.localStorage.setItem("jr-liked", "1");
      } catch {
        // Ignore storage errors
      }
      onNotify("Thanks for dropping a like!");
    } catch {
      setLikedLocally(false);
      setLikes((prev) => (prev && prev > 0 ? prev - 1 : 0));
      onNotify("Connection hiccup — try again");
    } finally {
      setLiking(false);
    }
  };

  const handleSubmitNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName) {
      setError("Add a name or callsign.");
      return;
    }
    if (trimmedMessage.length < 2) {
      setError("Write a quick note (at least 2 characters).");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "note",
          name: trimmedName,
          handle: handle.trim(),
          message: trimmedMessage,
          website,
        }),
      });
      const data = (await res.json()) as { notes?: GuestNote[]; error?: string };
      if (!res.ok) {
        setError(data.error ?? "Could not post note.");
        return;
      }
      if (Array.isArray(data.notes)) {
        setNotes(data.notes);
      }
      setName("");
      setHandle("");
      setMessage("");
      setComposerOpen(false);
      onNotify("Note saved to Workers KV");
    } catch {
      setError("Network error — try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const visibleNotes = showAll ? notes : notes.slice(0, 3);

  return (
    <div className="card-surface mt-8 overflow-hidden rounded-xl sm:mt-10">
      {/* Compact Header Bar */}
      <div
        className="flex flex-col gap-3 border-b px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg-muted)",
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: "var(--status)" }}
          />
          <span className="font-mono text-xs font-semibold" style={{ color: "var(--fg)" }}>
            Visitor Signal
          </span>
          <span
            className="rounded border px-1.5 py-0.5 font-mono text-[10px]"
            style={{
              borderColor: "var(--border)",
              color: "var(--fg-subtle)",
            }}
          >
            Workers KV
          </span>
          <span className="hidden text-xs sm:inline" style={{ color: "var(--fg-subtle)" }}>
            · Drop a quick like or sign the edge guestbook
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleLike}
            disabled={liking}
            aria-pressed={likedLocally}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer"
            style={{
              borderColor: likedLocally
                ? "color-mix(in srgb, var(--accent) 55%, transparent)"
                : "var(--border-strong)",
              backgroundColor: likedLocally ? "var(--accent-soft)" : "var(--bg-card)",
              color: likedLocally ? "var(--accent)" : "var(--fg)",
            }}
          >
            <HeartIcon
              filled={likedLocally}
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: "var(--accent)" }}
            />
            <span>{likes === null ? "—" : likes.toLocaleString("en-US")}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setComposerOpen((open) => !open);
              setError(null);
            }}
            aria-expanded={composerOpen}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer"
            style={{
              borderColor: composerOpen
                ? "color-mix(in srgb, var(--accent) 45%, transparent)"
                : "var(--border)",
              backgroundColor: composerOpen ? "var(--accent-soft)" : "var(--bg-card)",
              color: composerOpen ? "var(--accent)" : "var(--fg-muted)",
            }}
          >
            <MessageSquareIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{composerOpen ? "Close" : "Leave a note"}</span>
          </button>

          <a
            href="https://doodle.jessejesse.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors hover:opacity-90"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-card)",
              color: "var(--fg-muted)",
            }}
          >
            <span>Doodle</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent)" }} />
          </a>
        </div>
      </div>

      {/* Collapsible Note Composer */}
      {composerOpen && (
        <form
          onSubmit={handleSubmitNote}
          className="border-b p-4 sm:px-5"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "color-mix(in srgb, var(--bg) 55%, transparent)",
          }}
        >
          {/* Honeypot field for bots */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid gap-2.5 sm:grid-cols-2">
            <div>
              <label htmlFor="gb-name" className="sr-only">
                Name or callsign
              </label>
              <input
                id="gb-name"
                type="text"
                maxLength={40}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name or callsign *"
                className="w-full rounded-lg border px-3 py-2 font-mono text-xs outline-none"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg)",
                  color: "var(--fg)",
                }}
              />
            </div>
            <div>
              <label htmlFor="gb-handle" className="sr-only">
                Optional handle
              </label>
              <input
                id="gb-handle"
                type="text"
                maxLength={32}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@handle (optional)"
                className="w-full rounded-lg border px-3 py-2 font-mono text-xs outline-none"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                  color: "var(--fg)",
                }}
              />
            </div>
          </div>

          <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor="gb-message" className="sr-only">
              Short note
            </label>
            <input
              id="gb-message"
              type="text"
              maxLength={180}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Say hello, share a tip, or drop a quick note..."
              className="flex-1 rounded-lg border px-3 py-2 text-xs outline-none sm:text-sm"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg)",
                color: "var(--fg)",
              }}
            />
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex shrink-0 items-center justify-center rounded-lg px-4 py-2 font-mono text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              {submitting ? "Saving..." : "Post to KV"}
            </button>
          </div>

          <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
            <span style={{ color: error ? "var(--accent)" : "var(--fg-subtle)" }}>
              {error ?? "Stored globally at the edge in Cloudflare Workers KV."}
            </span>
            <span style={{ color: "var(--fg-subtle)" }}>{message.length}/180</span>
          </div>
        </form>
      )}

      {/* Recent Notes List */}
      <div className="px-4 py-3.5 sm:px-5">
        {visibleNotes.length === 0 ? (
          <p className="font-mono text-xs" style={{ color: "var(--fg-subtle)" }}>
            No dispatches logged yet — drop a like, sign the KV guestbook, or sketch anonymously on{" "}
            <a
              href="https://doodle.jessejesse.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-dotted underline-offset-4 transition-opacity hover:opacity-80"
              style={{ color: "var(--accent)" }}
            >
              doodle.jessejesse.com
            </a>
            .
          </p>
        ) : (
          <div className="space-y-2.5">
            <ul className="divide-y" style={{ borderColor: "var(--border)" }}>
              {visibleNotes.map((note) => (
                <li
                  key={note.id}
                  className="flex flex-col gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="min-w-0">
                    <span className="text-xs font-semibold" style={{ color: "var(--fg)" }}>
                      {note.name}
                    </span>
                    {note.handle && (
                      <span
                        className="ml-1.5 font-mono text-[11px]"
                        style={{ color: "var(--accent)" }}
                      >
                        {note.handle}
                      </span>
                    )}
                    <p
                      className="mt-0.5 break-words text-xs leading-relaxed sm:text-[13px]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {note.message}
                    </p>
                  </div>
                  <span
                    className="shrink-0 font-mono text-[11px]"
                    style={{ color: "var(--fg-subtle)" }}
                  >
                    {formatShortDate(note.createdAt)}
                  </span>
                </li>
              ))}
            </ul>

            {notes.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="font-mono text-[11px] transition-opacity hover:opacity-80 cursor-pointer"
                style={{ color: "var(--accent)" }}
              >
                {showAll ? "Show fewer" : `Show all ${notes.length} notes`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
