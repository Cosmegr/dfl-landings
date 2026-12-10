import Link from "next/link";
import { SITE_NAME } from "@/config/site";

const linkClass =
  "inline-flex min-h-11 items-center rounded-md text-zinc-500 transition-colors duration-150 hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-white/60";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-zinc-600">
          © {SITE_NAME} · Ingeniería Operativa & IA Aplicada B2B
        </p>
        <nav aria-label="Legal" className="flex gap-6">
          <Link href="/aviso-de-privacidad" className={linkClass}>
            Aviso de privacidad
          </Link>
          <Link href="/terminos" className={linkClass}>
            Términos
          </Link>
        </nav>
      </div>
    </footer>
  );
}
