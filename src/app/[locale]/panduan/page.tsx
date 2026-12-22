import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, formatGuideDate } from "@/content/panduan";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

const TITLE = "Panduan Tesis: Format, Kos & Proofreading";
const DESCRIPTION =
  "Panduan ringkas untuk pelajar siswazah di Malaysia: format tesis ikut universiti, kos proofreading dan cara selesaikan masalah Microsoft Word.";
const URL = `${SITE_URL}/ms/panduan`;

// Guides exist in Bahasa Melayu only, so /en/panduan is never generated.
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ms" }];
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Renaskah",
    locale: "ms_MY",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

export default async function GuidesPage(props: PageProps<"/[locale]/panduan">) {
  const { locale } = await props.params;
  if (locale !== "ms") notFound();

  return (
    <div className="container-page py-12 sm:py-20">
      <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-5xl">
        Panduan tesis
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
        Jawapan terus untuk soalan format, kos dan bahasa sebelum anda hantar tesis.
      </p>

      <ul className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.slug} className="relative flex flex-col rounded-2xl bg-surface p-6 neu-raised sm:p-8">
            <h2 className="font-serif text-xl font-semibold leading-snug text-ink-950 sm:text-2xl">
              <Link
                href={`/ms/panduan/${guide.slug}`}
                prefetch={false}
                className="after:absolute after:inset-0 after:rounded-2xl hover:text-copper-600"
              >
                {guide.title}
              </Link>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-500">{guide.description}</p>
            <p className="mt-auto pt-6 text-sm text-ink-400">
              Dikemas kini <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
