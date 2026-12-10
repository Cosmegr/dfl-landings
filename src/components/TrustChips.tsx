import { CheckIcon } from "@/components/icons";

const CHIPS = [
  "Factura CFDI 4.0",
  "Datos 100% tuyos",
  "Sin plazos forzosos",
  "Lean Six Sigma Master Black Belt (+15 años)",
];

/** Chips discretos de confianza bajo los CTAs (neutros, sin esmeralda). */
export function TrustChips({ className = "" }: { className?: string }) {
  return (
    <ul
      aria-label="Garantías de confianza"
      className={`flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-zinc-400 ${className}`}
    >
      {CHIPS.map((chip) => (
        <li key={chip} className="inline-flex items-center gap-1.5">
          <CheckIcon className="size-3.5 shrink-0 text-zinc-300" />
          {chip}
        </li>
      ))}
    </ul>
  );
}
