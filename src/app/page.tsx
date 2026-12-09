import Link from "next/link";
import { CAL_DIAGNOSTIC_URL, NICHES } from "@/config/niches";

export default function HomePage() {
  const items = Object.values(NICHES);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
          Digital Force Lab · Soluciones B2B & IA Aplicada
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white md:text-5xl">
          Automatización operativa e inteligencia artificial lista para producción
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          Selecciona tu vertical para conocer el programa piloto disponible este mes:
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-emerald-500/50 hover:bg-zinc-900"
            >
              <span className="text-xs font-medium text-emerald-400">
                {item.badge}
              </span>
              <h2 className="mt-2 text-lg font-semibold text-white group-hover:text-emerald-300">
                {item.shortName} →
              </h2>
              <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
                {item.subheadline}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={CAL_DIAGNOSTIC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
          >
            Agendar sesión de diagnóstico directa (15 min)
          </a>
        </div>
      </div>
    </main>
  );
}