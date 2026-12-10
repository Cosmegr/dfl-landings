export const TRACK_EVENTS = ["whatsapp_click", "cal_click"] as const;
export type TrackEvent = (typeof TRACK_EVENTS)[number];

export interface TrackPayload {
  event: TrackEvent;
  niche?: string;
  location?: string;
}

/**
 * Envía un evento a /api/track sin bloquear la navegación.
 * Usa sendBeacon (sobrevive al cambio de pestaña) y cae a fetch keepalive.
 * No usa cookies ni identificadores persistentes.
 */
export function track(payload: TrackPayload): void {
  if (typeof window === "undefined") return;

  const body = JSON.stringify({
    ...payload,
    path: window.location.pathname,
  });

  try {
    const blob = new Blob([body], { type: "application/json" });
    if (navigator.sendBeacon?.("/api/track", blob)) return;
  } catch {
    // continúa con fetch
  }

  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}
