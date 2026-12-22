import type { MetadataRoute } from "next";
import { locales } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";
import { guides } from "@/content/panduan";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}`]));

  const home: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "ms" ? 1 : 0.9,
    alternates: { languages },
  }));

  const latest = guides.map((g) => g.updated).sort().at(-1);

  return [
    ...home,
    { url: `${SITE_URL}/ms/panduan`, lastModified: latest, changeFrequency: "weekly", priority: 0.7 },
    ...guides.map((g) => ({
      url: `${SITE_URL}/ms/panduan/${g.slug}`,
      lastModified: g.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
