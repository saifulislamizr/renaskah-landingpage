/**
 * Section anchors such as "#harga" only exist on the home page. From any
 * deeper page (e.g. /ms/panduan) they must lead back to /ms#harga.
 */
export function resolveHomeHash(href: string, pathname: string | null): string {
  if (!href.startsWith("#")) return href;
  const [locale, ...rest] = (pathname ?? "").split("/").filter(Boolean);
  return rest.length > 0 ? `/${locale}${href}` : href;
}
