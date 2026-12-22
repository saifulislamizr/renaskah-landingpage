import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { guides, getGuide, formatGuideDate } from "@/content/panduan";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ locale: "ms", slug: g.slug }));
}

export async function generateMetadata(props: PageProps<"/[locale]/panduan/[slug]">): Promise<Metadata> {
  const guide = getGuide((await props.params).slug);
  if (!guide) return {};
  const url = `${SITE_URL}/ms/panduan/${guide.slug}`;

  return {
    title: guide.seoTitle,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.seoTitle,
      description: guide.description,
      url,
      siteName: "Renaskah",
      locale: "ms_MY",
      type: "article",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function GuidePage(props: PageProps<"/[locale]/panduan/[slug]">) {
  const { locale, slug } = await props.params;
  const guide = getGuide(slug);
  if (locale !== "ms" || !guide) notFound();

  const url = `${SITE_URL}/ms/panduan/${guide.slug}`;
  const organization = { "@type": "Organization", name: "Renaskah", url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        inLanguage: "ms",
        datePublished: guide.published,
        dateModified: guide.updated,
        mainEntityOfPage: url,
        image: `${SITE_URL}${OG_IMAGE.url}`,
        author: organization,
        publisher: organization,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Renaskah", item: `${SITE_URL}/ms` },
          { "@type": "ListItem", position: 2, name: "Panduan", item: `${SITE_URL}/ms/panduan` },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };
  const others = guides.filter((g) => g.slug !== guide.slug);
  const { Body } = guide;

  return (
    <div className="container-page py-10 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
        <Link href="/ms/panduan" prefetch={false} className="inline-flex min-h-11 items-center hover:text-copper-600">
          Semua panduan
        </Link>
      </nav>

      <header className="mt-2 max-w-3xl">
        <h1 className="text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-5xl sm:leading-[1.1]">
          {guide.title}
        </h1>
        <p className="mt-4 text-sm text-ink-400">
          Dikemas kini <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time>
        </p>
      </header>

      <div className="mt-8 grid gap-10 sm:mt-12 lg:grid-cols-[minmax(0,44rem)_16rem] lg:justify-between lg:gap-16">
        <nav aria-labelledby="toc-title" className="self-start lg:sticky lg:top-28 lg:order-last">
          <p id="toc-title" className="text-sm font-semibold text-ink-950">Dalam panduan ini</p>
          <ul className="mt-2 text-sm">
            {guide.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex min-h-9 items-center text-ink-500 hover:text-copper-600">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <article className="guide-prose">
            <Body />
          </article>

          <section className="mt-14 rounded-2xl bg-surface p-6 neu-raised sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-ink-950">{guide.cta.title}</h2>
            <p className="mt-2 text-base leading-relaxed text-ink-500">{guide.cta.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                href={buildWhatsAppLink(guide.cta.whatsapp, "panduan")}
                external
                size="lg"
                icon={<WhatsAppIcon className="h-5 w-5" />}
              >
                {guide.cta.label}
              </Button>
              <Button href="#harga" variant="secondary" size="lg">
                Senarai harga
              </Button>
            </div>
          </section>

          {others.length > 0 && (
            <section className="mt-12">
              <h2 className="font-serif text-xl font-semibold text-ink-950">Baca juga</h2>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {others.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/ms/panduan/${g.slug}`}
                      prefetch={false}
                      className="block py-4 font-medium text-ink-800 hover:text-copper-600"
                    >
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
