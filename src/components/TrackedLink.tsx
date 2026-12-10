"use client";

import type { ReactNode } from "react";
import { track, type TrackEvent } from "@/lib/analytics";

/** Enlace externo que registra un evento de conversión al hacer clic. */
export function TrackedLink({
  href,
  event,
  niche,
  location,
  className,
  children,
  "aria-label": ariaLabel,
}: {
  href: string;
  event: TrackEvent;
  niche?: string;
  location: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() => track({ event, niche, location })}
    >
      {children}
    </a>
  );
}
