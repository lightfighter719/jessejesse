"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubLogo,
  SearchIcon,
  SwapIcon,
  TerminalIcon,
} from "./Icons";

interface QuickLabProps {
  onNotify: (msg: string) => void;
}

interface CidrResult {
  valid: true;
  network: string;
  broadcast: string;
  mask: string;
  wildcard: string;
  range: string;
  usableHosts: string;
  ipClass: string;
  prefix: number;
}

interface CidrError {
  valid: false;
  message: string;
}

function intToIp(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
}

function calculateCidr(input: string): CidrResult | CidrError {
  const trimmed = input.trim();
  const match = trimmed.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if (!match) {
    return { valid: false, message: "Enter IPv4 CIDR notation like 192.168.1.0/24" };
  }
  const octets = match.slice(1, 5).map(Number);
  const prefix = Number(match[5]);
  if (octets.some((o) => o < 0 || o > 255) || prefix < 0 || prefix > 32) {
    return { valid: false, message: "Octets must be 0–255 and prefix must be /0–/32." };
  }

  const ipInt =
    (((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0);
  const maskInt = prefix === 0 ? 0 : ((~0 << (32 - prefix)) >>> 0);
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;

  let usableHostsNum: number;
  let range: string;

  if (prefix === 32) {
    usableHostsNum = 1;
    range = `${intToIp(networkInt)} (single host)`;
  } else if (prefix === 31) {
    usableHostsNum = 2;
    range = `${intToIp(networkInt)} – ${intToIp(broadcastInt)} (RFC 3021)`;
  } else {
    usableHostsNum = Math.pow(2, 32 - prefix) - 2;
    range = `${intToIp((networkInt + 1) >>> 0)} – ${intToIp((broadcastInt - 1) >>> 0)}`;
  }

  const firstOctet = octets[0];
  let ipClass = "Class E";
  if (firstOctet < 128) ipClass = "Class A";
  else if (firstOctet < 192) ipClass = "Class B";
  else if (firstOctet < 224) ipClass = "Class C";
  else if (firstOctet < 240) ipClass = "Class D (Multicast)";

  return {
    valid: true,
    network: `${intToIp(networkInt)}/${prefix}`,
    broadcast: intToIp(broadcastInt),
    mask: intToIp(maskInt),
    wildcard: intToIp(wildcardInt),
    range,
    usableHosts: usableHostsNum.toLocaleString("en-US"),
    ipClass,
    prefix,
  };
}

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function base64ToUtf8(b64: string): string {
  const binary = atob(b64.trim());
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const CIDR_PRESETS = ["10.71.9.0/24", "192.168.10.42/26", "172.16.0.0/20", "10.0.0.1/30"];
const GIT_PRESETS = ["user:lightfighter719", "cloudflare workers", "vinext", "nextjs tailwind"];

interface GitRepoItem {
  id: string;
  fullName: string;
  description: string;
  url: string;
  stars: number;
  language: string | null;
}

interface EdgeIpPayload {
  errors: unknown[];
  messages: unknown[];
  success: boolean;
  visitor: {
    ip: string;
    colo: string;
    location: string;
    asn: number | null;
    org: string | null;
    protocol: string;
    tls: string | null;
  };
  result: {
    etag: string;
    ipv4_cidrs: string[];
    ipv6_cidrs: string[];
  };
  source?: string;
}

function isIpv4(ip: string): boolean {
  const m = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  return Boolean(m && m.slice(1).every((n) => Number(n) >= 0 && Number(n) <= 255));
}

export function QuickLab({ onNotify }: QuickLabProps) {
  const [mode, setMode] = useState<"cidr" | "base64" | "github">("cidr");
  const [cidrInput, setCidrInput] = useState("10.71.9.0/24");

  const [b64Direction, setB64Direction] = useState<"encode" | "decode">("encode");
  const [b64Input, setB64Input] = useState("Jesse Roper // @Lightfighter719");
  const [copiedB64, setCopiedB64] = useState(false);

  const [gitQuery, setGitQuery] = useState("user:lightfighter719");
  const [gitItems, setGitItems] = useState<GitRepoItem[] | null>(null);
  const [gitSource, setGitSource] = useState<string | null>(null);
  const [gitLoading, setGitLoading] = useState(false);
  const [gitError, setGitError] = useState<string | null>(null);

  const [ipData, setIpData] = useState<EdgeIpPayload | null>(null);
  const [ipStatus, setIpStatus] = useState<number | null>(null);
  const [ipJsonOpen, setIpJsonOpen] = useState(false);
  const [copiedIpJson, setCopiedIpJson] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/ip", { cache: "no-store" })
      .then(async (res) => {
        if (cancelled) return;
        setIpStatus(res.status);
        if (!res.ok) return;
        const json = (await res.json()) as EdgeIpPayload;
        if (!cancelled) setIpData(json);
      })
      .catch(() => {
        if (!cancelled) setIpStatus(0);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const previewIpEnvelope = useMemo(() => {
    if (!ipData) return null;
    return {
      errors: ipData.errors,
      messages: ipData.messages,
      success: ipData.success,
      visitor: ipData.visitor,
      result: {
        etag: ipData.result.etag,
        ipv4_cidrs: ipData.result.ipv4_cidrs.slice(0, 4),
        ipv6_cidrs: ipData.result.ipv6_cidrs.slice(0, 2),
      },
    };
  }, [ipData]);

  const handleCopyIpJson = () => {
    if (!previewIpEnvelope) return;
    navigator.clipboard
      ?.writeText(JSON.stringify(previewIpEnvelope, null, 2))
      .then(() => {
        setCopiedIpJson(true);
        onNotify("Copied /api/ip JSON response");
        setTimeout(() => setCopiedIpJson(false), 1600);
      })
      .catch(() => onNotify("Clipboard unavailable"));
  };

  const runGitSearch = async (queryToRun: string) => {
    const trimmed = queryToRun.trim();
    if (!trimmed) return;
    setGitLoading(true);
    setGitError(null);
    try {
      const res = await fetch(`/api/git-search?q=${encodeURIComponent(trimmed)}`);
      const data = (await res.json()) as {
        items?: GitRepoItem[];
        source?: string;
        error?: string;
      };
      if (!res.ok) {
        setGitError(data.error ?? "Search failed.");
        return;
      }
      setGitItems(Array.isArray(data.items) ? data.items : []);
      setGitSource(data.source ?? null);
    } catch {
      setGitError("Network error while querying GitHub search.");
    } finally {
      setGitLoading(false);
    }
  };

  const cidrResult = useMemo(() => calculateCidr(cidrInput), [cidrInput]);

  const b64Output = useMemo(() => {
    if (!b64Input) return { ok: true as const, value: "" };
    try {
      const value =
        b64Direction === "encode" ? utf8ToBase64(b64Input) : base64ToUtf8(b64Input);
      return { ok: true as const, value };
    } catch {
      return { ok: false as const, value: "Invalid Base64 input string." };
    }
  }, [b64Direction, b64Input]);

  const handleSwapBase64 = () => {
    const nextDir = b64Direction === "encode" ? "decode" : "encode";
    if (b64Output.ok && b64Output.value) {
      setB64Input(b64Output.value);
    }
    setB64Direction(nextDir);
  };

  const handleCopyBase64 = () => {
    if (!b64Output.ok || !b64Output.value) return;
    navigator.clipboard
      ?.writeText(b64Output.value)
      .then(() => {
        setCopiedB64(true);
        onNotify("Copied Base64 output");
        setTimeout(() => setCopiedB64(false), 1600);
      })
      .catch(() => onNotify("Clipboard unavailable"));
  };

  return (
    <section
      id="lab"
      className="scroll-mt-20 border-t py-14 sm:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              className="font-mono text-xs font-medium tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              03 / Interactive Micro-Lab
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--fg)" }}
            >
              Built-in Net &amp; Dev Utility
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: "var(--fg-muted)" }}>
              A small taste of the browser and Worker tools I like shipping—try the IPv4 CIDR
              calculator, UTF-8 Base64 codec, or edge GitHub Search right here.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap rounded-lg border p-1"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-muted)",
            }}
          >
            <button
              type="button"
              onClick={() => setMode("cidr")}
              className="rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: mode === "cidr" ? "var(--bg-card)" : "transparent",
                color: mode === "cidr" ? "var(--accent)" : "var(--fg-muted)",
              }}
            >
              IPv4 CIDR
            </button>
            <button
              type="button"
              onClick={() => setMode("base64")}
              className="rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: mode === "base64" ? "var(--bg-card)" : "transparent",
                color: mode === "base64" ? "var(--accent)" : "var(--fg-muted)",
              }}
            >
              Base64
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("github");
                if (gitItems === null && !gitLoading) {
                  void runGitSearch(gitQuery);
                }
              }}
              className="rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: mode === "github" ? "var(--bg-card)" : "transparent",
                color: mode === "github" ? "var(--accent)" : "var(--fg-muted)",
              }}
            >
              GitHub Search
            </button>
          </div>
        </div>

        <div className="card-surface mt-8 rounded-xl p-5 sm:p-6">
          {mode === "cidr" ? (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 items-center gap-3 rounded-lg border px-3.5 py-2.5"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg)",
                  }}
                >
                  <TerminalIcon className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
                  <label htmlFor="cidr-input" className="sr-only">
                    IPv4 CIDR block
                  </label>
                  <input
                    id="cidr-input"
                    type="text"
                    value={cidrInput}
                    onChange={(e) => setCidrInput(e.target.value)}
                    placeholder="192.168.1.0/24"
                    className="w-full bg-transparent font-mono text-sm outline-none"
                    style={{ color: "var(--fg)" }}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {CIDR_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCidrInput(preset)}
                      className="rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer"
                      style={{
                        borderColor:
                          cidrInput === preset
                            ? "color-mix(in srgb, var(--accent) 50%, transparent)"
                            : "var(--border)",
                        backgroundColor:
                          cidrInput === preset ? "var(--accent-soft)" : "var(--bg-muted)",
                        color: cidrInput === preset ? "var(--accent)" : "var(--fg-muted)",
                      }}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {cidrResult.valid ? (
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
                  {[
                    { label: "Network Address", value: cidrResult.network, wide: false },
                    { label: "Broadcast Address", value: cidrResult.broadcast, wide: false },
                    { label: "Subnet Mask", value: cidrResult.mask, wide: false },
                    { label: "Usable Hosts", value: cidrResult.usableHosts, wide: false },
                    { label: "Usable Host Range", value: cidrResult.range, wide: true },
                    {
                      label: "Wildcard / Class",
                      value: `${cidrResult.wildcard} · ${cidrResult.ipClass}`,
                      wide: true,
                    },
                  ].map((metric) => (
                    <div
                      key={metric.label}
                      className={`min-w-0 rounded-lg border p-3 sm:p-3.5 ${
                        metric.wide ? "col-span-2 sm:col-span-1" : ""
                      }`}
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-muted)",
                      }}
                    >
                      <p
                        className="font-mono text-[10px] uppercase tracking-wider sm:text-[11px]"
                        style={{ color: "var(--fg-subtle)" }}
                      >
                        {metric.label}
                      </p>
                      <p
                        className="mt-1 font-mono text-[13px] font-semibold break-all sm:text-sm"
                        style={{ color: "var(--fg)" }}
                      >
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p
                  className="rounded-lg border px-4 py-3 font-mono text-xs"
                  style={{
                    borderColor: "color-mix(in srgb, var(--accent) 40%, transparent)",
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  {cidrResult.message}
                </p>
              )}

              {/* Live Edge IP & Cloudflare /ips Endpoint Demo */}
              <div
                className="rounded-lg border"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-muted)",
                }}
              >
                <div className="flex flex-col gap-3 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs">
                    <span
                      className="inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: "var(--status-soft)",
                        color: "var(--status)",
                      }}
                    >
                      GET /api/ip · {ipStatus ?? "..."}
                    </span>
                    <span className="font-semibold break-all" style={{ color: "var(--fg)" }}>
                      {ipData ? ipData.visitor.ip : "Detecting visitor IP..."}
                    </span>
                    {ipData && (
                      <span className="text-[11px]" style={{ color: "var(--fg-subtle)" }}>
                        {ipData.visitor.colo}
                        {ipData.visitor.asn ? ` · AS${ipData.visitor.asn}` : ""}
                        {ipData.visitor.location ? ` · ${ipData.visitor.location}` : ""}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {ipData && isIpv4(ipData.visitor.ip) && (
                      <button
                        type="button"
                        onClick={() => {
                          setCidrInput(`${ipData.visitor.ip}/24`);
                          onNotify(`Loaded ${ipData.visitor.ip}/24 into CIDR calc`);
                        }}
                        className="rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg-card)",
                          color: "var(--fg-muted)",
                        }}
                      >
                        Calc my /24
                      </button>
                    )}

                    {ipData?.result.ipv4_cidrs[0] && (
                      <button
                        type="button"
                        onClick={() => {
                          const cfCidr = ipData.result.ipv4_cidrs[0];
                          setCidrInput(cfCidr);
                          onNotify(`Loaded Cloudflare range ${cfCidr}`);
                        }}
                        className="rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg-card)",
                          color: "var(--fg-muted)",
                        }}
                      >
                        Calc CF CIDR
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setIpJsonOpen((open) => !open)}
                      aria-expanded={ipJsonOpen}
                      className="rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer"
                      style={{
                        borderColor: ipJsonOpen
                          ? "color-mix(in srgb, var(--accent) 45%, transparent)"
                          : "var(--border-strong)",
                        backgroundColor: ipJsonOpen ? "var(--accent-soft)" : "var(--bg-card)",
                        color: ipJsonOpen ? "var(--accent)" : "var(--fg)",
                      }}
                    >
                      {ipJsonOpen ? "Hide JSON" : "Inspect JSON"}
                    </button>
                  </div>
                </div>

                {ipJsonOpen && previewIpEnvelope && (
                  <div
                    className="border-t p-3.5"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg)",
                    }}
                  >
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span style={{ color: "var(--fg-subtle)" }}>
                          Cloudflare Edge IP Ranges ({ipData?.result.ipv4_cidrs.length ?? 0} IPv4 ·{" "}
                          {ipData?.result.ipv6_cidrs.length ?? 0} IPv6):
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyIpJson}
                        className="inline-flex items-center gap-1 rounded border px-2 py-0.5 transition-colors cursor-pointer"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg-muted)",
                          color: copiedIpJson ? "var(--status)" : "var(--fg-muted)",
                        }}
                      >
                        {copiedIpJson ? (
                          <CheckIcon className="h-3 w-3" />
                        ) : (
                          <CopyIcon className="h-3 w-3" />
                        )}
                        <span>{copiedIpJson ? "Copied" : "Copy JSON"}</span>
                      </button>
                    </div>

                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {ipData?.result.ipv4_cidrs.slice(0, 5).map((cidr) => (
                        <button
                          key={cidr}
                          type="button"
                          onClick={() => setCidrInput(cidr)}
                          className="rounded border px-2 py-0.5 font-mono text-[10px] transition-colors cursor-pointer"
                          style={{
                            borderColor:
                              cidrInput === cidr
                                ? "color-mix(in srgb, var(--accent) 50%, transparent)"
                                : "var(--border)",
                            backgroundColor:
                              cidrInput === cidr ? "var(--accent-soft)" : "var(--bg-muted)",
                            color: cidrInput === cidr ? "var(--accent)" : "var(--fg-muted)",
                          }}
                        >
                          {cidr}
                        </button>
                      ))}
                    </div>

                    <pre
                      className="overflow-x-auto whitespace-pre-wrap break-all rounded-lg border p-3 font-mono text-[11px] leading-relaxed"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-muted)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      <code>{JSON.stringify(previewIpEnvelope, null, 2)}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          ) : mode === "base64" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span style={{ color: "var(--fg-subtle)" }}>Mode:</span>
                  <span
                    className="rounded px-2 py-0.5 font-semibold"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    {b64Direction === "encode" ? "UTF-8 → Base64" : "Base64 → UTF-8"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSwapBase64}
                    className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-muted)",
                      color: "var(--fg-muted)",
                    }}
                  >
                    <SwapIcon className="h-3.5 w-3.5" />
                    Swap
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyBase64}
                    className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-muted)",
                      color: copiedB64 ? "var(--status)" : "var(--fg-muted)",
                    }}
                  >
                    {copiedB64 ? (
                      <CheckIcon className="h-3.5 w-3.5" />
                    ) : (
                      <CopyIcon className="h-3.5 w-3.5" />
                    )}
                    {copiedB64 ? "Copied" : "Copy output"}
                  </button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="b64-input"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--fg-subtle)" }}
                  >
                    Input ({b64Direction === "encode" ? "Plaintext" : "Base64"})
                  </label>
                  <textarea
                    id="b64-input"
                    rows={4}
                    value={b64Input}
                    onChange={(e) => setB64Input(e.target.value)}
                    className="w-full resize-none rounded-lg border p-3 font-mono text-xs leading-relaxed outline-none"
                    style={{
                      borderColor: "var(--border-strong)",
                      backgroundColor: "var(--bg)",
                      color: "var(--fg)",
                    }}
                  />
                </div>

                <div>
                  <p
                    className="mb-1.5 font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--fg-subtle)" }}
                  >
                    Output ({b64Direction === "encode" ? "Base64" : "Plaintext"})
                  </p>
                  <div
                    className="min-h-[104px] rounded-lg border p-3 font-mono text-xs leading-relaxed break-all"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-muted)",
                      color: b64Output.ok ? "var(--fg)" : "var(--accent)",
                    }}
                  >
                    {b64Output.value || (
                      <span style={{ color: "var(--fg-subtle)" }}>Waiting for input...</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void runGitSearch(gitQuery);
                }}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <div
                  className="flex flex-1 items-center gap-2.5 rounded-lg border px-3.5 py-2.5"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg)",
                  }}
                >
                  <SearchIcon className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
                  <label htmlFor="git-search-input" className="sr-only">
                    Search GitHub repositories
                  </label>
                  <input
                    id="git-search-input"
                    type="text"
                    value={gitQuery}
                    onChange={(e) => setGitQuery(e.target.value)}
                    placeholder="user:lightfighter719 or topic..."
                    className="w-full min-w-0 bg-transparent font-mono text-sm outline-none"
                    style={{ color: "var(--fg)" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={gitLoading}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg px-4 py-2.5 font-mono text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  {gitLoading ? "Searching..." : "Search"}
                </button>
              </form>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {GIT_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setGitQuery(preset);
                        void runGitSearch(preset);
                      }}
                      className="rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer"
                      style={{
                        borderColor:
                          gitQuery === preset
                            ? "color-mix(in srgb, var(--accent) 50%, transparent)"
                            : "var(--border)",
                        backgroundColor:
                          gitQuery === preset ? "var(--accent-soft)" : "var(--bg-muted)",
                        color: gitQuery === preset ? "var(--accent)" : "var(--fg-muted)",
                      }}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <a
                  href="https://git.jessejesse.workers.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] transition-opacity hover:opacity-80"
                  style={{ color: "var(--fg-subtle)" }}
                >
                  <GitHubLogo className="h-3 w-3" />
                  <span>
                    {gitSource === "git-worker"
                      ? "git Worker (Service Binding)"
                      : "git.jessejesse.workers.dev"}
                  </span>
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
              </div>

              {gitError ? (
                <p
                  className="rounded-lg border px-4 py-3 font-mono text-xs"
                  style={{
                    borderColor: "color-mix(in srgb, var(--accent) 40%, transparent)",
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  {gitError}
                </p>
              ) : gitLoading && gitItems === null ? (
                <p className="font-mono text-xs" style={{ color: "var(--fg-subtle)" }}>
                  Querying edge GitHub search...
                </p>
              ) : gitItems && gitItems.length === 0 ? (
                <p className="font-mono text-xs" style={{ color: "var(--fg-subtle)" }}>
                  No repositories matched &ldquo;{gitQuery}&rdquo;.
                </p>
              ) : gitItems ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {gitItems.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 flex-col justify-between rounded-lg border p-3.5 transition-colors hover:opacity-95"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-muted)",
                      }}
                    >
                      <div className="min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className="truncate font-mono text-xs font-semibold"
                            style={{ color: "var(--fg)" }}
                          >
                            {repo.fullName}
                          </span>
                          <ArrowUpRightIcon
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: "var(--fg-subtle)" }}
                          />
                        </div>
                        <p
                          className="mt-1.5 line-clamp-2 text-xs leading-relaxed"
                          style={{ color: "var(--fg-muted)" }}
                        >
                          {repo.description}
                        </p>
                      </div>

                      <div
                        className="mt-3 flex items-center justify-between gap-2 font-mono text-[11px]"
                        style={{ color: "var(--fg-subtle)" }}
                      >
                        <span>{repo.language ?? "Repo"}</span>
                        <span style={{ color: "var(--accent)" }}>
                          ★ {repo.stars.toLocaleString("en-US")}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
