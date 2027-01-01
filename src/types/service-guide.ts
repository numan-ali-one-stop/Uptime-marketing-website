import type { BlogBlock, BlogSection } from "@/types/blog";
import type { Faq } from "@/types/faqs";

/**
 * Long-form guide shown on a service page below its standard sections, from
 * an SEO team document. When present, its meta title and description replace
 * the service's own, and its FAQs join the page's FAQ section.
 */
export type ServiceGuide = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** Rendered as the section's h2 (the page hero already has the h1). */
  title: string;
  intro: BlogBlock[];
  /** Each section renders as an h3, its sub-headings as h4. */
  sections: BlogSection[];
  faqs: Faq[];
};
