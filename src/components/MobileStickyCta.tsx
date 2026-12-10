"use client";

import { track } from "@/lib/analytics";
import { ChatIcon } from "@/components/icons";

/** Barra fija inferior solo en móvil hacia Sofía (agente IA) por WhatsApp. */
export function MobileStickyCta({
  whatsappUrl,
  niche,
}: {
  whatsappUrl: string;
  niche: string;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-zinc-950/85 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          track({ event: "whatsapp_click", niche, location: "mobile_sticky" })
        }
        className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-5 text-[15px] font-semibold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
      >
        <ChatIcon className="size-4" />
        <span className="flex flex-col items-start leading-tight">
          <span>Hablar con Sofía por WhatsApp</span>
          <span className="text-[11px] font-medium text-zinc-900/75">
            Agente IA en vivo · responde en &lt; 60 seg
          </span>
        </span>
      </a>
    </div>
  );
}
