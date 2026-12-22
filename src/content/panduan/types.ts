import type { ComponentType } from "react";

export interface GuideSection {
  /** Anchor id of the matching <h2> in the article body. */
  id: string;
  label: string;
}

export interface Guide {
  slug: string;
  /** Page heading (h1). */
  title: string;
  /** <title> tag, kept under roughly 60 characters. */
  seoTitle: string;
  description: string;
  /** ISO dates (YYYY-MM-DD). Bump `updated` only when the content changes. */
  published: string;
  updated: string;
  sections: GuideSection[];
  cta: { title: string; body: string; label: string; whatsapp: string };
  Body: ComponentType;
}
