/**
 * Single source of truth for the public origin. Canonical, hreflang, og:url,
 * sitemap, robots and JSON-LD all read from here so they can never disagree.
 * Currently the live host is landing.renaskah.com (renaskah.com has no A/AAAA
 * records). When the apex domain is pointed at this app, set
 * NEXT_PUBLIC_SITE_URL=https://renaskah.com at build time and 301 the old host.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://landing.renaskah.com"
).replace(/\/$/, "");

/**
 * Share image, served from src/app/opengraph-image.png. It has to be named
 * explicitly: any `openGraph` object in a nested layout or page replaces the
 * one Next.js derives from the file, which silently drops the image.
 */
export const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Renaskah, Proofreading & Formatting",
};
