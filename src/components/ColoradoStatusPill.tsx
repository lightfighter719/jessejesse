"use client";

import { useEffect, useState } from "react";

function formatColoradoTime(): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Denver",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(new Date());
  } catch {
    return "";
  }
}

export function ColoradoStatusPill() {
  const [timeStr, setTimeStr] = useState<string | null>(null);
  const [tempF, setTempF] = useState<number | null>(null);
  const [condition, setCondition] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const tick = () => {
      if (!cancelled) setTimeStr(formatColoradoTime());
    };

    const initialTimer = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 15_000);

    fetch("/api/weather")
      .then(async (res): Promise<{ tempF?: number | null; condition?: string | null } | null> => {
        if (!res.ok) return null;
        const json: unknown = await res.json();
        if (!json || typeof json !== "object" || Array.isArray(json)) return null;
        return json as { tempF?: number | null; condition?: string | null };
      })
      .then((data) => {
        if (cancelled || !data) return;
        if (typeof data.tempF === "number") setTempF(data.tempF);
        if (typeof data.condition === "string") setCondition(data.condition);
      })
      .catch(() => {
        // Keep time-only display if weather fetch fails
      });

    return () => {
      cancelled = true;
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  const tooltip =
    tempF !== null
      ? `Colorado Springs, CO · ${tempF}°F${condition ? ` · ${condition}` : ""}`
      : "Colorado Springs, CO (Mountain Time)";

  return (
    <div
      title={tooltip}
      className="inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] leading-none whitespace-nowrap sm:text-xs"
      style={{
        backgroundColor: "var(--status-soft)",
        borderColor: "color-mix(in srgb, var(--status) 35%, transparent)",
        color: "var(--status)",
      }}
    >
      <span
        className="h-2 w-2 shrink-0 rounded-full"
        style={{ backgroundColor: "var(--status)" }}
      />
      <span>{timeStr ?? "Colorado · 719"}</span>
      {tempF !== null && (
        <>
          <span style={{ color: "var(--fg-subtle)" }}>·</span>
          <span style={{ color: "var(--fg)" }}>{tempF}°F</span>
        </>
      )}
      {timeStr && (
        <>
          <span style={{ color: "var(--fg-subtle)" }}>·</span>
          <span style={{ color: "var(--fg-muted)" }}>Colorado</span>
        </>
      )}
    </div>
  );
}
