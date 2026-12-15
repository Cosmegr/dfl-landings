import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CAL_DIAGNOSTIC_URL,
  GUARANTEE_DAYS,
  IMPLEMENTATION_STEPS,
  NICHES,
  WHATSAPP_NUMBER,
  formatMxn,
  type NicheConfig,
} from "@/config/niches";
import { SITE_NAME } from "@/config/site";
import { ProductMockupCompact } from "@/components/product-mockup";
import { TrackedLink } from "@/components/TrackedLink";
import { UrgencyBadge } from "@/components/UrgencyBadge";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { SiteFooter } from "@/components/SiteFooter";
import { TrustChips } from "@/components/TrustChips";
import {
  AlertIcon,
  ArrowRightIcon,
  AwardIcon,
  ChatIcon,
  CheckIcon,
  ChevronLeftIcon,
  PlusIcon,
  ShieldIcon,
  SparkIcon,
  XIcon,
} from "@/components/icons";

export function generateStaticParams() {
  return Object.keys(NICHES).map((niche) => ({ niche }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[niche]">): Promise<Metadata> {
  const { niche } = await params;
  const data = NICHES[niche];
  if (!data) return {};

  return {
    title: `${data.shortName}: ${data.descriptor}`,
    description: data.subheadline,
    alternates: { canonical: `/${data.slug}` },
    openGraph: {
      title: `${data.shortName}: ${data.descriptor} · ${SITE_NAME}`,
      description: data.subheadline,
      url: `/${data.slug}`,
      siteName: SITE_NAME,
      locale: "es_MX",
      type: "website",
    },
  };
}

/* Esmeralda reservado exclusivamente a CTAs primarios. */
const primaryCta =
  "group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-2 text-[15px] font-semibold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_24px_-8px_rgba(16,185,129,0.55)] transition duration-200 hover:bg-emerald-400 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300";

const secondaryCta =
  "group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-2 text-[15px] font-medium text-zinc-100 transition duration-200 hover:border-white/20 hover:bg-white/[0.06] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60";

const sectionClass = "border-t border-white/[0.06] py-16 md:py-20";
const h2Class =
  "mt-4 max-w-2xl text-balance text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl";

function Eyebrow({ index, children }: { index: string; children: string }) {
  return (
    <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
      <span className="text-zinc-600">{index}</span>
      <span aria-hidden className="h-px w-6 bg-white/10" />
      {children}
    </p>
  );
}

/**
 * Par de CTAs ordenado según data.primaryCta: el primario va en esmeralda
 * y primero; el otro queda como secundario hairline.
 */
function CtaPair({
  data,
  whatsappUrl,
  location,
  calLabel,
  whatsappLabel,
}: {
  data: NicheConfig;
  whatsappUrl: string;
  location: string;
  calLabel: string;
  whatsappLabel: string;
}) {
  const whatsappPrimary = data.primaryCta === "whatsapp";

  const cal = (
    <TrackedLink
      key="cal"
      href={CAL_DIAGNOSTIC_URL}
      event="cal_click"
      niche={data.slug}
      location={location}
      className={whatsappPrimary ? secondaryCta : primaryCta}
    >
      {calLabel}
      <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </TrackedLink>
  );

  const whatsapp = (
    <TrackedLink
      key="whatsapp"
      href={whatsappUrl}
      event="whatsapp_click"
      niche={data.slug}
      location={location}
      className={whatsappPrimary ? primaryCta : secondaryCta}
    >
      <ChatIcon
        className={`size-4 shrink-0 transition-colors ${
          whatsappPrimary ? "" : "text-zinc-400 group-hover:text-zinc-200"
        }`}
      />
      <span className="flex flex-col items-start text-left leading-tight">
        <span>{whatsappLabel}</span>
        <span
          className={`mt-0.5 text-[11px] font-medium ${
            whatsappPrimary
              ? "text-zinc-900/75"
              : "font-normal text-zinc-500 group-hover:text-zinc-400"
          }`}
        >
          Agente IA en vivo · responde en &lt; 60 seg
        </span>
      </span>
    </TrackedLink>
  );

  return <>{whatsappPrimary ? [whatsapp, cal] : [cal, whatsapp]}</>;
}

function DepositCard({
  data,
  className = "",
}: {
  data: NicheConfig;
  className?: string;
}) {
  const credited = data.depositCreditedToSetup;
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/[0.07] bg-zinc-900/40 p-6 md:p-7 ${className}`}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <div className="flex items-center justify-between">
        <span className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-100">
          <ShieldIcon className="size-4" />
        </span>
        <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-xs tabular-nums text-zinc-300">
          {GUARANTEE_DAYS} días
        </span>
      </div>
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
        {data.depositNoun === "apartado"
          ? "Apartado de implementación"
          : "Depósito de compromiso"}
      </p>
      <p className="mt-1 text-3xl font-semibold tracking-[-0.03em] tabular-nums text-white">
        {formatMxn(data.depositAmount)}{" "}
        <span className="text-sm font-normal tracking-normal text-zinc-500">
          MXN · 100% reembolsable{credited ? " · abonable al setup" : ""}
        </span>
      </p>
      <h3 className="mt-6 text-base font-semibold tracking-[-0.01em] text-white">
        {data.guaranteeName}
      </h3>
      <p className="mt-2 text-pretty text-[15px] leading-relaxed text-zinc-300">
        {data.guaranteeText}
      </p>
    </div>
  );
}

function PackagesBlock({
  data,
  whatsappUrl,
}: {
  data: NicheConfig;
  whatsappUrl: string;
}) {
  const packages = data.packages ?? [];
  const bonuses = data.bonuses ?? [];
  const bonusTotal = bonuses.reduce((sum, b) => sum + b.value, 0);

  return (
    <>
      <div className="mt-10 grid gap-3 lg:grid-cols-3">
        {packages.map((pkg, i) => {
          const featured = packages.some((p) => p.featured)
            ? Boolean(pkg.featured)
            : i === 1;
          return (
            <article
              key={pkg.id}
              className={`relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-colors duration-200 md:p-7 ${
                featured
                  ? "border-white/20 bg-zinc-900/80 hover:border-white/30"
                  : "border-white/[0.07] bg-zinc-900/40 hover:border-white/15"
              }`}
            >
              {featured ? (
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
              ) : null}
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                Paquete 0{i + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-[-0.015em] text-white">
                {pkg.name}
              </h3>
              <p className="mt-0.5 text-sm text-zinc-400">{pkg.tagline}</p>

              <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.06]">
                <div className="bg-zinc-900 p-3.5">
                  <dt className="text-xs text-zinc-500">Setup único</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums text-white">
                    {formatMxn(pkg.setup)}
                  </dd>
                </div>
                <div className="bg-zinc-900 p-3.5">
                  <dt className="text-xs text-zinc-500">Mensualidad</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums text-white">
                    {formatMxn(pkg.monthly)}
                    <span className="text-xs font-normal text-zinc-500">
                      {" "}
                      /mes
                    </span>
                  </dd>
                </div>
              </dl>
              <p className="mt-2 text-xs text-zinc-500">
                MXN + IVA · Factura CFDI 4.0
              </p>

              {pkg.seatsNote ? (
                <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200">
                  <CheckIcon className="size-3.5 shrink-0" />
                  {pkg.seatsNote}
                </p>
              ) : null}

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                <span className="text-zinc-300">Ideal para: </span>
                {pkg.idealFor}
              </p>

              <ul className="mt-5 space-y-2.5">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-zinc-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <TrackedLink
                  href={CAL_DIAGNOSTIC_URL}
                  event="cal_click"
                  niche={data.slug}
                  location={`pkg_${pkg.id}`}
                  className={`${secondaryCta} w-full`}
                >
                  Agendar diagnóstico de 15 min
                  <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </TrackedLink>
              </div>
            </article>
          );
        })}
      </div>

      {bonuses.length > 0 ? (
        <div className="mt-3 rounded-2xl border border-white/[0.07] bg-zinc-900/40 p-6 md:p-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-base font-semibold tracking-[-0.01em] text-white">
              Bonos incluidos sin bajar el precio
            </h3>
            <p className="text-sm tabular-nums text-zinc-400">
              Valor total {formatMxn(bonusTotal)} MXN
            </p>
          </div>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.06] md:grid-cols-3">
            {bonuses.map((bonus, i) => (
              <li key={bonus.name} className="bg-zinc-950 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tabular-nums text-zinc-600">
                    Bono 0{i + 1}
                  </span>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] font-medium tabular-nums text-zinc-300">
                    Valor {formatMxn(bonus.value)}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  {bonus.name}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {bonus.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <DepositCard data={data} className="mt-3" />

      <div className="mt-6 flex justify-center">
        {data.primaryCta === "whatsapp" ? (
          <TrackedLink
            href={whatsappUrl}
            event="whatsapp_click"
            niche={data.slug}
            location="pricing"
            className={primaryCta}
          >
            <ChatIcon className="size-4 shrink-0" />
            <span className="flex flex-col items-start text-left leading-tight">
              <span>Hablar con Sofía por WhatsApp</span>
              <span className="mt-0.5 text-[11px] font-medium text-zinc-900/75">
                Agente IA en vivo · responde en &lt; 60 seg
              </span>
            </span>
          </TrackedLink>
        ) : (
          <TrackedLink
            href={CAL_DIAGNOSTIC_URL}
            event="cal_click"
            niche={data.slug}
            location="pricing"
            className={primaryCta}
          >
            Agendar diagnóstico de 15 min
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </TrackedLink>
        )}
      </div>
    </>
  );
}

export default async function NicheLandingPage({
  params,
}: PageProps<"/[niche]">) {
  const { niche } = await params;
  const data = NICHES[niche];

  if (!data) {
    notFound();
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    data.whatsappPrefill
  )}`;

  const entry = data.packages?.[0];
  const planSummary = `${data.packages ? "Desde " : ""}${formatMxn(
    entry?.setup ?? data.setupPrice
  )} setup + ${formatMxn(entry?.monthly ?? data.monthlyPrice)}/mes + IVA`;

  return (
    <>
      <main className="relative isolate min-h-dvh overflow-x-clip bg-zinc-950 text-zinc-100 selection:bg-white/15 selection:text-white">
        {/* Fondo: retícula hairline + halo superior neutro */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-280px] -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.08),transparent)]"
        />

        {/* Header persistente */}
        <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-zinc-950/75 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
            <Link
              href="/"
              className="-ml-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-zinc-300 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-white/60"
            >
              <ChevronLeftIcon className="size-4" />
              Digital Force Lab
            </Link>
            {/* En móvil lo cubre MobileStickyCta */}
            <TrackedLink
              href={whatsappUrl}
              event="whatsapp_click"
              niche={data.slug}
              location="header"
              className="group hidden min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 text-[13px] font-semibold text-zinc-950 transition duration-200 hover:bg-emerald-400 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 md:inline-flex"
            >
              Hablar con Sofía (IA 24/7)
              <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </TrackedLink>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          {/* 1 · Hero a 2 columnas */}
          <section
            aria-labelledby="hero-title"
            className="grid items-center gap-10 pb-14 pt-10 md:pb-16 md:pt-14 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex min-h-7 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300">
                  <span aria-hidden className="size-1.5 rounded-full bg-zinc-400" />
                  {data.badge}
                </span>
                <UrgencyBadge />
              </div>

              <h1
                id="hero-title"
                className="mt-6 text-balance bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.035em] text-transparent sm:text-5xl lg:text-[3.25rem]"
              >
                {data.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-200">
                {data.subheadline}
              </p>
              <p className="mt-3 text-xs text-zinc-400">
                *Cifras y tiempos estimados; consulta supuestos y alcances en{" "}
                <Link href="/terminos" className="underline hover:text-zinc-200">
                  términos y condiciones
                </Link>
                .
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CtaPair
                  data={data}
                  whatsappUrl={whatsappUrl}
                  location="hero"
                  calLabel="Agendar diagnóstico de 15 min"
                  whatsappLabel="Hablar con Sofía por WhatsApp"
                />
              </div>

              <TrustChips className="mt-6" />
            </div>

            <div className="lg:col-span-5">
              <ProductMockupCompact niche={data.slug} />
            </div>
          </section>

          {/* 2 · Cuellos de botella (rojo/ámbar exclusivo) */}
          <section aria-labelledby="pains" className={sectionClass}>
            <Eyebrow index="01">Diagnóstico</Eyebrow>
            <h2 id="pains" className={h2Class}>
              ¿Te pasa alguno de estos cuellos de botella?
            </h2>

            <ul className="mt-10 grid gap-3 lg:grid-cols-3">
              {data.painPoints.map((pain, i) => (
                <li
                  key={pain}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-zinc-900/40 p-6 transition-colors duration-200 hover:border-rose-500/25"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-500/50 to-amber-400/40"
                  />
                  <div className="flex items-center justify-between">
                    <span className="grid size-9 place-items-center rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-400">
                      <AlertIcon className="size-4" />
                    </span>
                    <span className="font-mono text-xs tabular-nums text-amber-400/70">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed text-zinc-300">
                    {pain}
                  </p>
                </li>
              ))}
            </ul>

            {/* Magnitud económica del problema */}
            <div className="mt-3 flex flex-col gap-1 rounded-2xl border border-rose-500/20 bg-gradient-to-r from-rose-500/[0.08] to-amber-400/[0.04] px-6 py-4 sm:flex-row sm:items-baseline sm:gap-3">
              <p className="text-base font-semibold tabular-nums text-rose-300">
                {data.painCost.amount}
              </p>
              <p className="text-sm text-amber-200/70">{data.painCost.basis}</p>
            </div>
          </section>

          {/* 3 · Producto: antes vs después */}
          <section aria-labelledby="demo" className={sectionClass}>
            <Eyebrow index="02">Producto</Eyebrow>
            <h2 id="demo" className={h2Class}>
              {data.shortName}
              <span className="block text-lg font-normal tracking-normal text-zinc-400 md:text-xl">
                {data.descriptor}
              </span>
            </h2>

            {/* Contenedor reservado para video demo (se activa con demoVideoUrl) */}
            {data.demoVideoUrl ? (
              <div className="mt-10 aspect-video overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900">
                <video
                  src={data.demoVideoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="size-full object-cover"
                />
              </div>
            ) : null}

            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-2">
              <div className="bg-zinc-950 p-6 md:p-7">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                  Antes
                </p>
                <h3 className="mt-2 text-base font-semibold text-zinc-300">
                  Operación manual actual
                </h3>
                <ul className="mt-6 space-y-4">
                  {data.beforeAfter.before.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-zinc-400">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-rose-500/20 bg-rose-500/10 text-rose-400">
                        <XIcon className="size-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative bg-zinc-900/60 p-6 md:p-7">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                  Después
                </p>
                <h3 className="mt-2 text-base font-semibold text-white">
                  Con Digital Force Lab
                </h3>
                <ul className="mt-6 space-y-4">
                  {data.beforeAfter.after.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-zinc-200">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-white/15 bg-white/[0.06] text-zinc-100">
                        <CheckIcon className="size-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 4 · Entregables */}
          <section aria-labelledby="deliverables" className={sectionClass}>
            <Eyebrow index="03">Qué incluye</Eyebrow>
            <h2 id="deliverables" className="sr-only">
              Entregables
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">
              {data.deliverables.map((item, i) => (
                <article
                  key={item.title}
                  className="group relative bg-zinc-950 p-6 transition-colors duration-200 hover:bg-zinc-900/70 md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors duration-200 group-hover:border-white/20">
                      <CheckIcon className="size-4" />
                    </span>
                    <span className="font-mono text-xs tabular-nums text-zinc-600">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-base font-semibold tracking-[-0.01em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <h3 className="mt-12 flex items-center gap-2 text-sm font-semibold text-white">
              <SparkIcon className="size-4 text-zinc-300" />
              Módulos de IA
            </h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {data.aiModules.map((mod) => (
                <li
                  key={mod.name}
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 rounded-xl border border-white/[0.07] bg-zinc-900/40 px-4 py-3 transition-colors duration-200 hover:border-white/15"
                >
                  <span className="text-sm text-zinc-200">{mod.name}</span>
                  {mod.tech ? (
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                      {mod.tech}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          {/* 5 · Implementación en 3 pasos */}
          <section aria-labelledby="steps" className={sectionClass}>
            <Eyebrow index="04">Implementación</Eyebrow>
            <h2 id="steps" className={h2Class}>
              Cómo arranca tu piloto en 7 días
            </h2>
            <ol className="mt-10 grid gap-3 md:grid-cols-3">
              {IMPLEMENTATION_STEPS.map((step, i) => (
                <li
                  key={step.when}
                  className="relative rounded-2xl border border-white/[0.07] bg-zinc-900/40 p-6 md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] font-mono text-sm font-semibold tabular-nums text-zinc-100">
                      {i + 1}
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-xs tabular-nums text-zinc-300">
                      {step.when}
                    </span>
                  </div>
                  <h3 className="mt-6 text-base font-semibold tracking-[-0.01em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 6 · Prueba transferida + respaldo Master Black Belt */}
          <section aria-labelledby="proof" className={sectionClass}>
            <Eyebrow index="05">Respaldo</Eyebrow>
            <h2 id="proof" className={h2Class}>
              Método de ingeniería operativa, aplicado a tu operación
            </h2>
            <div className="mt-10 grid gap-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="rounded-2xl border border-white/[0.07] bg-zinc-900/40 p-6 md:p-7">
                <span className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200">
                  <AwardIcon className="size-4" />
                </span>
                <p className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white tabular-nums">
                  15+ años
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-300">
                  Respaldo Master Black Belt
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                  Mejora de procesos con Lean Six Sigma: línea base, causa raíz
                  y control, antes de automatizar.
                </p>
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-zinc-900/40 p-6 md:p-7">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                  Prueba transferida
                </p>
                <p className="mt-4 text-pretty text-[15px] leading-relaxed text-zinc-300 md:text-base">
                  {data.transferredProof}
                </p>
              </div>
            </div>
          </section>

          {/* 6 · Precio post-piloto + garantía */}
          <section aria-labelledby="pricing" className={sectionClass}>
            <Eyebrow index="06">Inversión</Eyebrow>
            <h2 id="pricing" className={h2Class}>
              {data.packages
                ? `Elige tu paquete: precio transparente, ${data.perUnitNote}`
                : "Precio transparente, desde el primer día"}
            </h2>
            {data.packages ? (
              <PackagesBlock data={data} whatsappUrl={whatsappUrl} />
            ) : (
            <div className="mt-10 grid gap-3 md:grid-cols-2">
              {/* Plan: setup + mensualidad */}
              <div className="flex flex-col rounded-2xl border border-white/[0.07] bg-zinc-900/40 p-6 md:p-7">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                  Plan {data.slug === "distribuidores-gps" ? "marca blanca" : "completo"}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.06]">
                  <div className="bg-zinc-900 p-4">
                    <dt className="text-xs text-zinc-500">Setup único</dt>
                    <dd className="mt-1 text-xl font-semibold tabular-nums text-white">
                      {formatMxn(data.setupPrice)}
                    </dd>
                  </div>
                  <div className="bg-zinc-900 p-4">
                    <dt className="text-xs text-zinc-500">Mensualidad</dt>
                    <dd className="mt-1 text-xl font-semibold tabular-nums text-white">
                      {formatMxn(data.monthlyPrice)}
                      <span className="text-sm font-normal text-zinc-500">
                        {" "}
                        /mes
                      </span>
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200">
                  <CheckIcon className="size-3.5" />
                  {data.perUnitNote}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {data.planDetail}
                </p>
                <p className="mt-2 text-xs text-zinc-500">
                  Precios en MXN + IVA · Factura CFDI 4.0
                </p>
                <div className="mt-auto pt-6">
                  {data.primaryCta === "whatsapp" ? (
                    <TrackedLink
                      href={whatsappUrl}
                      event="whatsapp_click"
                      niche={data.slug}
                      location="pricing"
                      className={`${primaryCta} w-full`}
                    >
                      <ChatIcon className="size-4 shrink-0" />
                      <span className="flex flex-col items-start text-left leading-tight">
                        <span>Hablar con Sofía por WhatsApp</span>
                        <span className="mt-0.5 text-[11px] font-medium text-zinc-900/75">
                          Agente IA en vivo · responde en &lt; 60 seg
                        </span>
                      </span>
                    </TrackedLink>
                  ) : (
                    <TrackedLink
                      href={CAL_DIAGNOSTIC_URL}
                      event="cal_click"
                      niche={data.slug}
                      location="pricing"
                      className={`${primaryCta} w-full`}
                    >
                      Agendar diagnóstico de 15 min
                      <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </TrackedLink>
                  )}
                </div>
              </div>

              <DepositCard data={data} />

              {/* Marca Blanca para agencias y socios */}
              {data.whiteLabel ? (
                <div className="rounded-2xl border border-white/[0.07] bg-zinc-900/40 p-6 md:col-span-2 md:p-7">
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="max-w-md">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                        Para agencias y socios
                      </p>
                      <h3 className="mt-2 text-base font-semibold tracking-[-0.01em] text-white">
                        Opción Marca Blanca
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        Opera la plataforma con tu propia marca para tus
                        clientes. {data.perUnitNote}.
                      </p>
                    </div>
                    <dl className="grid shrink-0 grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.06] md:w-96">
                      <div className="bg-zinc-900 p-4">
                        <dt className="text-xs text-zinc-500">Setup único</dt>
                        <dd className="mt-1 text-lg font-semibold tabular-nums text-white">
                          {formatMxn(data.whiteLabel.setup)}
                        </dd>
                      </div>
                      <div className="bg-zinc-900 p-4">
                        <dt className="text-xs text-zinc-500">Mensualidad</dt>
                        <dd className="mt-1 text-lg font-semibold tabular-nums text-white">
                          {formatMxn(data.whiteLabel.monthly)}
                          <span className="text-sm font-normal text-zinc-500">
                            {" "}
                            /mes
                          </span>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              ) : null}
            </div>
            )}
          </section>

          {/* 7 · FAQ */}
          <section aria-labelledby="faq" className={sectionClass}>
            <Eyebrow index="07">Preguntas frecuentes</Eyebrow>
            <h2 id="faq" className={h2Class}>
              Antes de agendar
            </h2>
            <div className="mt-10 divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.07]">
              {data.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group bg-zinc-900/30 transition-colors duration-200 open:bg-zinc-900/60"
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-medium text-zinc-100 transition-colors hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white/50 md:px-6 [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <PlusIcon className="size-4 shrink-0 text-zinc-500 transition-transform duration-200 group-open:rotate-45" />
                  </summary>
                  <p className="px-5 pb-5 text-pretty text-sm leading-relaxed text-zinc-400 md:px-6">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* 8 · Oferta piloto + precio + cierre */}
          <section aria-label="Oferta piloto" className="pb-24 pt-4 md:pb-28">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-900/50 px-6 py-12 text-center sm:px-10 md:py-14">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.06),transparent)]"
              />
              <div className="relative flex justify-center">
                <UrgencyBadge />
              </div>
              <p className="relative mx-auto mt-6 max-w-xl text-balance text-lg font-medium leading-snug tracking-[-0.01em] text-white md:text-xl">
                {data.pilotOffer}
              </p>

              <dl className="relative mx-auto mt-6 grid max-w-lg grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] text-left sm:grid-cols-2">
                <div className="bg-zinc-900 px-4 py-3">
                  <dt className="text-[11px] text-zinc-500">
                    {data.depositNoun === "apartado"
                      ? "Apartado reembolsable"
                      : "Depósito de compromiso · 100% reembolsable"}
                    {data.depositCreditedToSetup ? " · abonable al setup" : ""}
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold tabular-nums text-white">
                    {formatMxn(data.depositAmount)} MXN
                  </dd>
                </div>
                <div className="bg-zinc-900 px-4 py-3">
                  <dt className="text-[11px] text-zinc-500">
                    {data.packages ? "3 paquetes" : "Plan"} · {data.perUnitNote}
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold tabular-nums text-white">
                    {planSummary}
                  </dd>
                </div>
              </dl>
              <p className="relative mx-auto mt-3 max-w-md text-xs leading-relaxed text-zinc-500">
                Garantía de puesta en marcha en {GUARANTEE_DAYS} días: si no opera
                conforme a lo acordado, te devolvemos el{" "}
                {data.depositNoun ?? "depósito"}.
              </p>

              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <CtaPair
                  data={data}
                  whatsappUrl={whatsappUrl}
                  location="final"
                  calLabel="Reservar lugar piloto ahora"
                  whatsappLabel="Consultar por WhatsApp"
                />
              </div>
            </div>
          </section>
        </div>
      </main>

      <div className="pb-24 md:pb-0">
        <SiteFooter />
      </div>
      <MobileStickyCta whatsappUrl={whatsappUrl} niche={data.slug} />
    </>
  );
}
