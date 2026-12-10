import type { MetadataRoute } from "next";
import { NICHES } from "@/config/niches";
import { SITE_URL } from "@/config/site";

// Fecha fija: evita new Date() en el prerender (Cache Components).
const LAST_MODIFIED = "2026-12-10";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...Object.values(NICHES).map((niche) => ({
      url: `${SITE_URL}/${niche.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...["aviso-de-privacidad", "terminos"].map((path) => ({
      url: `${SITE_URL}/${path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
