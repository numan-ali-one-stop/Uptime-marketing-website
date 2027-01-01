import type { BlogBlock, BlogPost } from "@/types/blog";

import { aiAgentsForBusiness } from "./ai-agents-for-business";
import { seoForSmallBusinesses } from "./seo-for-small-businesses";
import { whatAreAiAgents } from "./what-are-ai-agents-for-business";
import { whatIsAeo } from "./what-is-aeo-answer-engine-optimization";
import { aiSolutionsForSmallBusinesses } from "./ai-solutions-for-small-businesses";
import { emailMarketingStrategies } from "./email-marketing-strategies-that-increase-conversions";
import { geoVsSeo } from "./geo-vs-seo-get-cited-in-ai-answers";
import { aiTransformingDigitalMarketing } from "./how-ai-is-transforming-digital-marketing";
import { mobileAppDevelopmentCost } from "./mobile-app-development-cost";
import { socialMediaStrategies } from "./social-media-marketing-strategies-for-small-businesses";
import { websiteNotIndexed } from "./website-not-indexed-by-google";
import { websiteRedesignSeoChecklist } from "./website-redesign-seo-checklist";

/** All published posts, newest first. Add new posts to this list. */
export const blogPosts: BlogPost[] = [
  whatAreAiAgents,
  whatIsAeo,
  websiteNotIndexed,
  emailMarketingStrategies,
  aiSolutionsForSmallBusinesses,
  socialMediaStrategies,
  aiTransformingDigitalMarketing,
  websiteRedesignSeoChecklist,
  geoVsSeo,
  mobileAppDevelopmentCost,
  seoForSmallBusinesses,
  aiAgentsForBusiness,
].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt)
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** Posts filed under a given service (sub-service slug), for cross-linking. */
export function getPostsForService(serviceSlug: string): BlogPost[] {
  return blogPosts.filter((post) => post.subCategory.slug === serviceSlug);
}

function blockText(block: BlogBlock): string {
  switch (block.type) {
    case "paragraph":
    case "heading":
      return block.text;
    case "list":
      return block.items.join(" ");
    case "table":
      return [...block.head, ...block.rows.flat()].join(" ");
  }
}

/** Estimated reading time in minutes, at ~225 words per minute. */
export function readingMinutes(post: BlogPost): number {
  const text = [
    ...post.intro,
    ...[...post.sections, ...post.closingSections].flatMap((s) => s.blocks),
  ]
    .map(blockText)
    .concat(post.faqs.map((faq) => `${faq.question} ${faq.answer}`))
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 225));
}

export function formatPostDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
