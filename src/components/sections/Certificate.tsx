import Image from "next/image";
import type { SiteContent } from "@/content/schema";
import HighlightedText from "@/components/ui/HighlightedText";
import { CheckIcon } from "@/components/ui/icons";

const SAMPLE_SRC = "/images/sijil/contoh-sijil-proofreading.jpg";

/**
 * The certificate that comes with a finished job. The image is a
 * watermarked sample without a client name or signature; never swap in
 * a real client's certificate.
 */
export default function Certificate({ content }: { content: SiteContent }) {
  const { certificate: c } = content;

  return (
    <section id="sijil" className="scroll-mt-20 py-12 sm:py-24">
      <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
        <div>
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            <HighlightedText line={c.title} />
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-500">{c.body}</p>
          <h3 className="mt-6 text-sm font-semibold text-ink-800">{c.detailsTitle}</h3>
          <ul className="mt-3 space-y-2">
            {c.details.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-700">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure>
          <a
            href={SAMPLE_SRC}
            target="_blank"
            rel="noopener"
            aria-label={c.enlargeLabel}
            className="block overflow-hidden rounded-2xl bg-surface p-2 neu-raised sm:p-3"
          >
            <Image
              src={SAMPLE_SRC}
              alt={c.imageAlt}
              width={1400}
              height={990}
              className="h-auto w-full rounded-lg"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </a>
          <figcaption className="mt-3 text-center text-xs text-ink-400">{c.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
