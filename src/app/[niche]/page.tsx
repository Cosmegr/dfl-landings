import { notFound } from "next/navigation";
import {
  CAL_DIAGNOSTIC_URL,
  NICHES,
  WHATSAPP_NUMBER,
} from "@/config/niches";

export function generateStaticParams() {
  return Object.keys(NICHES).map((niche) => ({ niche }));
}

export default async function NicheLandingPage({
  params,
}: {
  params: Promise<{ niche: string }>;
}) {
  const { niche } = await params;
  const data = NICHES[niche];

  if (!data) {
    notFound();
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    data.whatsappPrefill
  )}`;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
          {data.badge}
        </span>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white md:text-5xl md:leading-tight">
          {data.headline}
        </h1>

        <p className="mt-6 text-lg text-zinc-400 md:text-xl">
          {data.subheadline}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={CAL_DIAGNOSTIC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-6 py-4 text-base font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            Agendar diagnóstico de 15 min
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-6 py-4 text-base font-semibold text-white transition hover:border-zinc-500 hover:bg-zinc-800"
          >
            Hablar con Sofía por WhatsApp
          </a>
        </div>

        <section className="mt-16 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8">
          <h2 className="text-xl font-semibold text-white">
            ¿Te pasa alguno de estos cuellos de botella?
          </h2>
          <ul className="mt-4 space-y-3 text-zinc-300">
            {data.painPoints.map((pain) => (
              <li key={pain} className="flex items-start gap-3">
                <span className="mt-1 text-emerald-400">✕</span>
                <span>{pain}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {data.deliverables.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6"
            >
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{item.detail}</p>
            </div>
          ))}
        </section>

        <footer className="mt-16 rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-8 text-center">
          <p className="text-sm font-medium text-emerald-400">
            {data.pilotOffer}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={CAL_DIAGNOSTIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              Reservar lugar piloto ahora
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-700 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}