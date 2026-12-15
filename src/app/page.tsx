import Link from "next/link";
import {
  CAL_DIAGNOSTIC_URL,
  GUARANTEE_DAYS,
  NICHES,
  WHATSAPP_NUMBER,
  formatMxn,
} from "@/config/niches";
import { ArrowRightIcon, ChatIcon, ShieldIcon } from "@/components/icons";
import { TrackedLink } from "@/components/TrackedLink";
import { SiteFooter } from "@/components/SiteFooter";
import { UrgencyBadge } from "@/components/UrgencyBadge";
import { TrustChips } from "@/components/TrustChips";

const HOME_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola Sofía, vengo de la página de Digital Force Lab y quiero información sobre los programas piloto."
)}`;

/* Esmeralda reservado exclusivamente a CTAs primarios. */
const primaryCta =
  "group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-2 text-[15px] font-semibold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_24px_-8px_rgba(16,185,129,0.55)] transition duration-200 hover:bg-emerald-400 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300";

const secondaryCta =
  "group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-2 text-[15px] font-medium text-zinc-100 transition duration-200 hover:border-white/20 hover:bg-white/[0.06] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60";

export default function HomePage() {
  const items = Object.values(NICHES);

  return (
    <>
      <main className="relative isolate min-h-dvh overflow-x-clip bg-zinc-950 text-zinc-100 selection:bg-white/15 selection:text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-280px] -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.08),transparent)]"
        />

        <div className="mx-auto max-w-5xl px-5 pb-24 pt-16 sm:px-6 md:pt-24">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex min-h-7 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300">
              <span aria-hidden className="size-1.5 rounded-full bg-zinc-400" />
              Digital Force Lab · Soluciones B2B & IA Aplicada
            </span>
            <UrgencyBadge />
          </div>

          <h1 className="mt-7 max-w-4xl text-balance bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.035em] text-transparent sm:text-5xl md:text-[3.5rem]">
            Sistemas operativos con IA para tu industria: despliegue dedicado y
            garantía de operación en piloto
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-zinc-200">
            Selecciona tu vertical para conocer el programa piloto disponible este mes:
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={CAL_DIAGNOSTIC_URL}
              event="cal_click"
              location="home_hero"
              className={primaryCta}
            >
              Agendar diagnóstico de 15 min
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </TrackedLink>
            <TrackedLink
              href={HOME_WHATSAPP_URL}
              event="whatsapp_click"
              location="home_hero"
              className={secondaryCta}
            >
              <ChatIcon className="size-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-200" />
              <span className="flex flex-col items-start text-left leading-tight">
                <span>Hablar con Sofía por WhatsApp</span>
                <span className="mt-0.5 text-[11px] text-zinc-500 group-hover:text-zinc-400">
                  Agente IA en vivo · responde en &lt; 60 seg
                </span>
              </span>
            </TrackedLink>
          </div>

          <TrustChips className="mt-6" />

          <p className="mt-14 flex items-start gap-2 text-sm text-zinc-300">
            <ShieldIcon className="mt-0.5 size-4 shrink-0 text-zinc-400" />
            <span>
              Depósito o apartado 100% reembolsable (desde{" "}
              {formatMxn(Math.min(...items.map((i) => i.depositAmount)))} MXN
              según la vertical) si al día {GUARANTEE_DAYS} el sistema no opera
              conforme a lo acordado.
            </span>
          </p>

          <ul className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-2">
            {items.map((item, i) => (
              <li
                key={item.slug}
                className={`bg-zinc-950 ${
                  i === items.length - 1 && items.length % 2 === 1
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <Link
                  href={`/${item.slug}`}
                  className="group flex h-full cursor-pointer flex-col p-6 transition-colors duration-200 hover:bg-zinc-900/70 focus-visible:bg-zinc-900/70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white/50 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs font-medium text-zinc-500">
                      {item.badge}
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                        3 lugares piloto
                      </span>
                      <span className="font-mono text-xs tabular-nums text-zinc-600">
                        0{i + 1}
                      </span>
                    </span>
                  </div>
                  <h2 className="mt-4 flex items-start justify-between gap-4 text-lg font-semibold leading-snug tracking-[-0.015em] text-white">
                    <span>
                      {item.shortName}
                      <span className="mt-0.5 block text-sm font-normal tracking-normal text-zinc-400">
                        {item.descriptor}
                      </span>
                    </span>
                    <ArrowRightIcon className="mt-1 size-4 shrink-0 text-zinc-500 transition duration-200 group-hover:translate-x-1 group-hover:text-white" />
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    <strong className="font-semibold tabular-nums text-zinc-100">
                      {item.cardHook}.
                    </strong>{" "}
                    {item.subheadline}
                  </p>
                  <p className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-5 text-sm">
                    <span className="font-semibold tabular-nums text-white">
                      {item.packages ? "Desde " : ""}
                      {formatMxn(item.setupPrice)} setup + {formatMxn(item.monthlyPrice)}/mes
                    </span>
                    <span className="text-xs text-zinc-500">
                      + IVA · {item.perUnitNote} · {item.packages ? `${item.packages.length} paquetes · ` : ""}
                      {item.depositNoun ?? "depósito"} {formatMxn(item.depositAmount)} reembolsable
                    </span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex justify-center">
            <TrackedLink
              href={CAL_DIAGNOSTIC_URL}
              event="cal_click"
              location="home_bottom"
              className={primaryCta}
            >
              Agendar sesión de diagnóstico directa (15 min)
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </TrackedLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
