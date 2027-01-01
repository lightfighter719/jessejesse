import { NextResponse } from "next/server";

const COLORADO_SPRINGS_LAT = 38.8339;
const COLORADO_SPRINGS_LON = -104.8214;

function describeWmoCode(code: number): string {
  if (code === 0) return "Clear";
  if (code === 1 || code === 2) return "Partly Cloudy";
  if (code === 3) return "Cloudy";
  if (code === 45 || code === 48) return "Fog";
  if (code >= 51 && code <= 57) return "Drizzle";
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return "Rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "Snow";
  if (code >= 95) return "Storm";
  return "Fair";
}

export async function GET() {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${COLORADO_SPRINGS_LAT}&longitude=${COLORADO_SPRINGS_LON}` +
      `&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=America%2FDenver`;

    const res = await fetch(url, {
      headers: { Accept: "application/json", "User-Agent": "jessejesse.com" },
    });

    if (!res.ok) {
      return NextResponse.json({ tempF: null, condition: null }, { status: 502 });
    }

    const data = (await res.json()) as {
      current?: { temperature_2m?: number; weather_code?: number };
    };

    const rawTemp = data.current?.temperature_2m;
    const rawCode = data.current?.weather_code;

    if (typeof rawTemp !== "number") {
      return NextResponse.json({ tempF: null, condition: null }, { status: 502 });
    }

    return NextResponse.json(
      {
        tempF: Math.round(rawTemp),
        condition: typeof rawCode === "number" ? describeWmoCode(rawCode) : null,
        location: "Colorado Springs, CO",
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, max-age=600, stale-while-revalidate=1800",
        },
      },
    );
  } catch (err) {
    console.error(JSON.stringify({ event: "weather_fetch_error", error: String(err) }));
    return NextResponse.json({ tempF: null, condition: null }, { status: 502 });
  }
}
