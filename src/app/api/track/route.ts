import { TRACK_EVENTS, type TrackEvent } from "@/lib/analytics";
import { TRACK_ALLOWED_HOSTS } from "@/config/site";
import { NICHES } from "@/config/niches";

const MAX_BODY_BYTES = 2048;
const SAFE_TOKEN = /^[a-z0-9_\-/]{1,64}$/i;

function hostOf(value: string | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).hostname;
  } catch {
    return null;
  }
}

function isAllowedSource(request: Request): boolean {
  // Origin es más fiable en POST; Referer como respaldo (p. ej. sendBeacon).
  const host =
    hostOf(request.headers.get("origin")) ??
    hostOf(request.headers.get("referer"));
  if (!host) return false;
  return TRACK_ALLOWED_HOSTS.includes(host);
}

export async function POST(request: Request) {
  if (!isAllowedSource(request)) {
    return new Response(null, { status: 403 });
  }

  const raw = await request.text();
  if (raw.length === 0 || raw.length > MAX_BODY_BYTES) {
    return new Response(null, { status: 413 });
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }

  if (typeof data !== "object" || data === null) {
    return new Response(null, { status: 400 });
  }

  const { event, niche, location, path } = data as Record<string, unknown>;

  if (!TRACK_EVENTS.includes(event as TrackEvent)) {
    return new Response(null, { status: 400 });
  }
  if (niche !== undefined && (typeof niche !== "string" || !(niche in NICHES))) {
    return new Response(null, { status: 400 });
  }
  for (const value of [location, path]) {
    if (value !== undefined && (typeof value !== "string" || !SAFE_TOKEN.test(value))) {
      return new Response(null, { status: 400 });
    }
  }

  // Sin IP ni user-agent: solo el evento agregado (ver aviso de privacidad).
  console.info(
    JSON.stringify({
      type: "track",
      event,
      niche: niche ?? null,
      location: location ?? null,
      path: path ?? null,
      at: new Date().toISOString(),
    })
  );

  return new Response(null, { status: 204 });
}
