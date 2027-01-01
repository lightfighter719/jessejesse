import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Route Not Found",
  description: "The requested route could not be found on JesseJesse.com.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-arch-grid px-4 py-16">
      <div className="card-surface w-full max-w-md rounded-xl p-6 text-center sm:p-8">
        <p
          className="font-mono text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          HTTP 404 · Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight" style={{ color: "var(--fg)" }}>
          Route Not Found
        </h1>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
          That path doesn&rsquo;t exist on jessejesse.com. Head back to the main terminal.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg px-4 py-2.5 font-mono text-xs font-semibold transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-fg)",
          }}
        >
          cd ~ (Back to JesseJesse.com)
        </Link>
      </div>
    </main>
  );
}
