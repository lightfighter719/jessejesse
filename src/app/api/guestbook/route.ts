import { NextResponse } from "next/server";
import { env } from "cloudflare:workers";

export interface GuestNote {
  id: string;
  name: string;
  handle?: string;
  message: string;
  createdAt: string;
}

const LIKES_KEY = "jessejesse:likes";
const NOTES_KEY = "jessejesse:notes";
const MAX_NOTES = 24;

function getKv(): KVNamespace | null {
  const binding = (env as Partial<Cloudflare.Env> | undefined)?.KV;
  return binding ?? null;
}

function cleanText(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function cleanHandle(input: unknown): string | undefined {
  if (typeof input !== "string") return undefined;
  const cleaned = input
    .trim()
    .replace(/^@+/, "")
    .replace(/[^a-zA-Z0-9._-]/g, "")
    .slice(0, 30);
  return cleaned ? `@${cleaned}` : undefined;
}

async function hashIp(request: Request): Promise<string> {
  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest))
    .slice(0, 8)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function readGuestbook(kv: KVNamespace): Promise<{ likes: number; notes: GuestNote[] }> {
  const [rawLikes, rawNotes] = await Promise.all([
    kv.get(LIKES_KEY),
    kv.get<GuestNote[]>(NOTES_KEY, "json"),
  ]);
  const parsedLikes = Number.parseInt(rawLikes ?? "0", 10);
  const likes = Number.isFinite(parsedLikes) && parsedLikes >= 0 ? parsedLikes : 0;
  const notes = Array.isArray(rawNotes) ? rawNotes.slice(0, MAX_NOTES) : [];
  return { likes, notes };
}

export async function GET() {
  const kv = getKv();
  if (!kv) {
    return NextResponse.json(
      { likes: 0, notes: [], storage: "unavailable" },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const data = await readGuestbook(kv);
    return NextResponse.json(
      { ...data, storage: "kv" },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error(JSON.stringify({ event: "guestbook_get_error", error: String(err) }));
    return NextResponse.json(
      { error: "Unable to read guestbook right now." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function POST(request: Request) {
  const kv = getKv();
  if (!kv) {
    return NextResponse.json(
      { error: "Workers KV binding is not configured." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Honeypot check to silently drop simple bot submissions
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    const current = await readGuestbook(kv);
    return NextResponse.json(current, { status: 200, headers: { "Cache-Control": "no-store" } });
  }

  const action = body.action;
  const ipHash = await hashIp(request);

  if (action === "like") {
    try {
      const rlKey = `jessejesse:rl:like:${ipHash}`;
      const rlCount = Number.parseInt((await kv.get(rlKey)) ?? "0", 10);
      if (rlCount >= 5) {
        const current = await readGuestbook(kv);
        return NextResponse.json(
          { likes: current.likes, error: "Easy there—try again in a minute." },
          { status: 429, headers: { "Cache-Control": "no-store" } },
        );
      }

      const rawLikes = await kv.get(LIKES_KEY);
      const currentLikes = Number.parseInt(rawLikes ?? "0", 10);
      const nextLikes = (Number.isFinite(currentLikes) && currentLikes >= 0 ? currentLikes : 0) + 1;

      await Promise.all([
        kv.put(LIKES_KEY, String(nextLikes)),
        kv.put(rlKey, String(rlCount + 1), { expirationTtl: 60 }),
      ]);

      return NextResponse.json(
        { likes: nextLikes },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    } catch (err) {
      console.error(JSON.stringify({ event: "guestbook_like_error", error: String(err) }));
      return NextResponse.json({ error: "Could not save like." }, { status: 500 });
    }
  }

  if (action === "note") {
    const name = cleanText(body.name, 40);
    const handle = cleanHandle(body.handle);
    const message = cleanText(body.message, 180);

    if (name.length < 1) {
      return NextResponse.json({ error: "Add a name or callsign." }, { status: 400 });
    }
    if (message.length < 2) {
      return NextResponse.json({ error: "Write a short note (at least 2 characters)." }, { status: 400 });
    }

    try {
      const rlKey = `jessejesse:rl:note:${ipHash}`;
      const recent = await kv.get(rlKey);
      if (recent) {
        return NextResponse.json(
          { error: "Give it a minute before posting another note." },
          { status: 429, headers: { "Cache-Control": "no-store" } },
        );
      }

      const existing = (await kv.get<GuestNote[]>(NOTES_KEY, "json")) ?? [];
      const newNote: GuestNote = {
        id: crypto.randomUUID(),
        name,
        ...(handle ? { handle } : {}),
        message,
        createdAt: new Date().toISOString(),
      };

      const nextNotes = [newNote, ...(Array.isArray(existing) ? existing : [])].slice(0, MAX_NOTES);

      await Promise.all([
        kv.put(NOTES_KEY, JSON.stringify(nextNotes)),
        kv.put(rlKey, "1", { expirationTtl: 60 }),
      ]);

      return NextResponse.json(
        { note: newNote, notes: nextNotes },
        { status: 201, headers: { "Cache-Control": "no-store" } },
      );
    } catch (err) {
      console.error(JSON.stringify({ event: "guestbook_note_error", error: String(err) }));
      return NextResponse.json({ error: "Could not save your note." }, { status: 500 });
    }
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}
