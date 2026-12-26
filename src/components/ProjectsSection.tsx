"use client";

import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/data/profile";
import { ArrowUpRightIcon } from "./Icons";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Web Apps",
  "Edge & Workers",
  "Dev Tools",
  "Retro & Fun",
];

interface ProjectsSectionProps {
  onOpenFieldNote?: () => void;
}

export function ProjectsSection({ onOpenFieldNote }: ProjectsSectionProps) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const visible =
    selected === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === selected);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t py-14 sm:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="font-mono text-xs font-medium tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              02 / Selected Work
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--fg)" }}
            >
              Builds, Edge Tools &amp; Web Experiments
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: "var(--fg-muted)" }}>
              From full-stack Next.js hubs and Cloudflare Workers utilities to nostalgic retro
              browser projects.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className="rounded-md border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? "var(--accent-soft)" : "var(--bg-muted)",
                    borderColor: active
                      ? "color-mix(in srgb, var(--accent) 45%, transparent)"
                      : "var(--border)",
                    color: active ? "var(--accent)" : "var(--fg-muted)",
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.id}
              className="card-interactive flex flex-col justify-between rounded-xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--fg-subtle)" }}
                  >
                    {project.category}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium"
                    style={{
                      backgroundColor:
                        project.status === "Live" ? "var(--status-soft)" : "var(--bg-muted)",
                      color: project.status === "Live" ? "var(--status)" : "var(--fg-muted)",
                    }}
                  >
                    {project.status === "Live" && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: "var(--status)" }}
                      />
                    )}
                    {project.status}
                  </span>
                </div>

                <h3
                  className="mt-3 text-lg font-semibold tracking-tight"
                  style={{ color: "var(--fg)" }}
                >
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {project.summary}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-muted)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.action === "field-note" ? (
                  <button
                    type="button"
                    onClick={onOpenFieldNote}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-opacity hover:opacity-80 cursor-pointer"
                    style={{ color: "var(--accent)" }}
                  >
                    <span>{project.linkLabel ?? "Read note"}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </button>
                ) : project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-opacity hover:opacity-80"
                    style={{ color: "var(--accent)" }}
                  >
                    <span>{project.linkLabel ?? "Inspect"}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
