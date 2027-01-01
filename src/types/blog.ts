import type { Photo } from "@/data/photos";
import type { Faq } from "@/types/faqs";

/**
 * Inline text in blog content supports two bits of markup:
 * `**bold**` and `[link text](/path-or-url)`. Paths starting with `/` render
 * as internal Next.js links; anything else opens in a new tab.
 */
export type RichText = string;

export type BlogBlock =
  | { type: "paragraph"; text: RichText }
  | { type: "heading"; text: string }
  | { type: "list"; ordered: boolean; items: RichText[] }
  | { type: "table"; head: RichText[]; rows: RichText[][] };

/** One H2 heading and everything under it, rendered as its own <section>. */
export type BlogSection = {
  id: string;
  title: string;
  blocks: BlogBlock[];
};

export type BlogTaxonomy = {
  name: string;
  /** Service category or sub-service slug this maps to on the site. */
  slug: string;
};

export type BlogPost = {
  slug: string;
  /** The on-page H1. */
  title: string;
  /** The <title> tag, used as-is (no " | Uptime Marketing" suffix). */
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogTaxonomy;
  subCategory: BlogTaxonomy;
  keywords: string[];
  /** ISO dates (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt: string;
  cover: Photo;
  intro: BlogBlock[];
  sections: BlogSection[];
  faqTitle: string;
  faqs: Faq[];
  /** Sections rendered after the FAQs (e.g. "Final thoughts"). */
  closingSections: BlogSection[];
  /** Optional closing call to action, shown in a highlighted box at the end. */
  cta?: RichText;
};
