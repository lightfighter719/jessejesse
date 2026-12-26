import { NextResponse } from "next/server";

interface CloudflareIpsEnvelope {
  errors: unknown[];
  messages: unknown[];
  success: boolean;
  result: {
    etag: string;
    ipv4_cidrs: string[];
    ipv6_cidrs: string[];
  };
}

interface CfRequestMetadata {
  colo?: string;
  city?: string;
  region?: string;
  country?: string;
  asn?: number;
  asOrganization?: string;
  httpProtocol?: string;
  tlsVersion?: string;
}

const FALLBACK_CF_IPS: CloudflareIpsEnvelope = {
  errors: [],
  messages: [],
  success: true,
  result: {
    etag: "a8e453d9d129a3769407127936edfdb0",
    ipv4_cidrs: [
      "173.245.48.0/20",
      "103.21.244.0/22",
      "103.22.200.0/22",
      "103.31.4.0/22",
      "141.101.64.0/18",
      "108.162.192.0/18",
      "190.93.240.0/20",
      "188.114.96.0/20",
      "197.234.240.0/22",
      "198.41.128.0/17",
      "162.158.0.0/15",
      "104.16.0.0/13",
      "104.24.0.0/14",
      "172.64.0.0/13",
      "131.0.72.0/22",
    ],
    ipv6_cidrs: [
      "2400:cb00::/32",
      "2606:4700::/32",
      "2803:f800::/32",
      "2405:b500::/32",
      "2405:8100::/32",
      "2a06:98c0::/29",
      "2c0f:f248::/32",
    ],
  },
};

async function fetchCloudflareIps(): Promise<{
  envelope: CloudflareIpsEnvelope;
  live: boolean;
}> {
  try {
    const res = await fetch("https://api.cloudflare.com/client/v4/ips", {
      headers: {
        Accept: "application/json",
        "User-Agent": "jessejesse.com",
      },
    });
    if (!res.ok) {
      return { envelope: FALLBACK_CF_IPS, live: false };
    }
    const data = (await res.json()) as CloudflareIpsEnvelope;
    if (data?.success && Array.isArray(data?.result?.ipv4_cidrs)) {
      return { envelope: data, live: true };
    }
  } catch {
    // Fall back gracefully when offline
  }
  return { envelope: FALLBACK_CF_IPS, live: false };
}

export async function GET(request: Request) {
  const cf = (request as Request & { cf?: CfRequestMetadata }).cf;
  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "127.0.0.1";

  const locationParts = [cf?.city, cf?.region, cf?.country].filter(Boolean);
  const { envelope, live } = await fetchCloudflareIps();

  return NextResponse.json(
    {
      errors: envelope.errors,
      messages: envelope.messages,
      success: envelope.success,
      visitor: {
        ip,
        colo: cf?.colo ?? "LOCAL",
        location: locationParts.length ? locationParts.join(", ") : "Local Dev",
        asn: cf?.asn ?? null,
        org: cf?.asOrganization ?? null,
        protocol: cf?.httpProtocol ?? "HTTP/1.1",
        tls: cf?.tlsVersion ?? null,
      },
      result: {
        etag: envelope.result.etag,
        ipv4_cidrs: envelope.result.ipv4_cidrs,
        ipv6_cidrs: envelope.result.ipv6_cidrs,
      },
      source: live ? "api.cloudflare.com/client/v4/ips" : "cached-snapshot",
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
