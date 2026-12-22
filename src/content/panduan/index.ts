import type { Guide } from "./types";
import { kosProofreading } from "./kos-proofreading";
import { formatUitm } from "./format-uitm";

/**
 * Guides are written in Bahasa Melayu only, so they live under /ms/panduan
 * and have no /en counterpart. To add one: create a file beside this one
 * and list it here. The index page, sitemap and schema pick it up.
 */
export const guides: Guide[] = [kosProofreading, formatUitm];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function formatGuideDate(iso: string): string {
  return new Intl.DateTimeFormat("ms-MY", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
