import { NextResponse } from "next/server";
import { env } from "cloudflare:workers";

export interface GitSearchRepo {
  id: string;
  fullName: string;
  description: string;
  url: string;
  stars: number;
  language: string | null;
}

interface RawRepoLike {
  id?: number | string;
  full_name?: string;
  name?: string;
  description?: string | null;
  html_url?: string;
  url?: string;
  stargazers_count?: number;
  stars?: number;
  language?: string | null;
}

function normalizeItems(payload: unknown): GitSearchRepo[] | null {
  let rawList: unknown[] | null = null;

  if (Array.isArray(payload)) {
    rawList = payload;
  } else if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>;
    if (Array.isArray(obj.items)) {
      rawList = obj.items;
    } else if (Array.isArray(obj.results)) {
      rawList = obj.results;
    } else if (Array.isArray(obj.repositories)) {
      rawList = obj.repositories;
    }
  }

  if (!rawList) return null;

  const normalized: GitSearchRepo[] = [];
  for (const entry of rawList.slice(0, 6)) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as RawRepoLike;
    const fullName = item.full_name ?? item.name;
    const url = item.html_url ?? item.url;
    if (!fullName || !url || !url.startsWith("http")) continue;
    normalized.push({
      id: String(item.id ?? fullName),
      fullName,
      description: item.description?.trim() || "No description provided.",
      url,
      stars: typeof item.stargazers_count === "number"
        ? item.stargazers_count
        : typeof item.stars === "number"
          ? item.stars
          : 0,
      language: item.language ?? null,
    });
  }

  return normalized;
}

async function queryServiceBinding(
  binding: Fetcher,
  query: string,
): Promise<GitSearchRepo[] | null> {
  const encoded = encodeURIComponent(query);
  const candidateUrls = [
    `https://git.jessejesse.workers.dev/?q=${encoded}`,
    `https://git.jessejesse.workers.dev/search?q=${encoded}`,
  ];

  for (const url of candidateUrls) {
    try {
      const res = await binding.fetch(url, {
        headers: {
          Accept: "application/json",
          "User-Agent": "jessejesse.com",
        },
      });
      if (!res.ok) continue;
      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.includes("json")) continue;
      const data = await res.json();
      const items = normalizeItems(data);
      if (items !== null) return items;
    } catch {
      // Try next candidate or fall through to public GitHub API
    }
  }

  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim().slice(0, 100);

  if (!query) {
    return NextResponse.json(
      { error: "Enter a search query (e.g. user:lightfighter719)." },
      { status: 400 },
    );
  }

  const gitApi = (env as Partial<Cloudflare.Env> | undefined)?.GIT_API;

  // 1. Try Jesse's Cloudflare Worker Service Binding (`git`) first
  if (gitApi) {
    const workerItems = await queryServiceBinding(gitApi, query);
    if (workerItems !== null) {
      return NextResponse.json(
        { source: "git-worker", query, items: workerItems },
        { status: 200, headers: { "Cache-Control": "public, max-age=60" } },
      );
    }
  }

  // 2. Graceful fallback to GitHub's public Search API
  try {
    const res = await fetch(
      `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&per_page=6`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "jessejesse.com",
        },
      },
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: `GitHub search returned HTTP ${res.status}. Try again shortly.` },
        { status: res.status === 403 ? 429 : 502 },
      );
    }
    const data = await res.json();
    const items = normalizeItems(data) ?? [];
    return NextResponse.json(
      { source: "github-api", query, items },
      { status: 200, headers: { "Cache-Control": "public, max-age=60" } },
    );
  } catch (err) {
    console.error(JSON.stringify({ event: "git_search_error", error: String(err) }));
    return NextResponse.json(
      { error: "Unable to reach GitHub search right now." },
      { status: 502 },
    );
  }
}
