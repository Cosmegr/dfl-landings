"use client";

import { useSyncExternalStore } from "react";

const SPOTS = 3;

function subscribe(onChange: () => void) {
  // Recalcula al volver a la pestaña (p. ej. si cambió el día).
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

/** Texto calculado en el navegador: nunca queda congelado en el HTML estático. */
function getSnapshot(): string {
  const now = new Date();
  const month = new Intl.DateTimeFormat("es-MX", { month: "long" }).format(now);
  const monthLabel = month.charAt(0).toUpperCase() + month.slice(1);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeft = lastDay - now.getDate();

  const closing =
    daysLeft === 0
      ? "Cierre hoy"
      : `Cierre en ${daysLeft} ${daysLeft === 1 ? "día" : "días"}`;

  return `Cohorte ${monthLabel} · ${closing} · ${SPOTS} lugares disponibles`;
}

function getServerSnapshot(): null {
  return null;
}

export function UrgencyBadge() {
  const label = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span
      className="inline-flex min-h-7 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium tabular-nums text-zinc-300"
    >
      <span aria-hidden className="relative flex size-1.5">
        <span className="absolute inline-flex size-full rounded-full bg-sky-400 opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex size-1.5 rounded-full bg-sky-400" />
      </span>
      {label ?? `Cohorte del mes · ${SPOTS} lugares disponibles`}
    </span>
  );
}
