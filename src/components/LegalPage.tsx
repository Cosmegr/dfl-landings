import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeftIcon } from "@/components/icons";
import { SiteFooter } from "@/components/SiteFooter";
import { LEGAL } from "@/config/site";

/** Plantilla tipográfica para páginas legales (estilo Swiss, sin plugins). */
export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <main className="min-h-dvh bg-zinc-950 text-zinc-100 selection:bg-white/15 selection:text-white">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <nav className="flex h-16 items-center">
            <Link
              href="/"
              className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm text-zinc-400 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-white/60"
            >
              <ChevronLeftIcon className="size-4" />
              Digital Force Lab
            </Link>
          </nav>
          <article className="pb-24 pt-10 md:pt-16 [&_a]:text-zinc-100 [&_a]:underline [&_a]:decoration-white/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-white [&_h2]:mt-12 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-[-0.01em] [&_h2]:text-white [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-zinc-400 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ul]:text-zinc-400">
            <h1 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
              {title}
            </h1>
            <p className="!mt-3 text-sm !text-zinc-500">
              Última actualización: {LEGAL.lastUpdated}
            </p>
            {children}
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
