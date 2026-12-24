import type { Metadata } from "next";

import { BlogPostCard } from "@/components/blog/blog-post-card";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { Section } from "@/components/ui/section";
import { blogPosts } from "@/data/blog";
import { pagePhotos } from "@/data/photos";
import { siteConfig } from "@/data/site";
import { blogSchema, breadcrumbSchema } from "@/lib/schema";

const url = `${siteConfig.url}/blog`;
const description =
  "Practical guides from Uptime Marketing on AI agents, automation, SEO, AEO and digital growth, written for business owners who want results.";

export const metadata: Metadata = {
  title: "Blog: AI, SEO & Digital Growth Guides",
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title: `Blog | ${siteConfig.name}`,
    description,
    url,
  },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Blog", url },
          ]),
          blogSchema(blogPosts),
        ]}
      />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        eyebrow="Blog & Insights"
        title="Guides to AI, Search and Growth"
        subtitle="Plain-English articles on AI agents, automation, SEO and answer engine optimization, so you can make better decisions for your business."
        photo={pagePhotos.blog}
      />

      <Section className="bg-bg-surface">
        <AnimatedGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </AnimatedGroup>
      </Section>

      <FinalCtaSection
        heading="Want this done for your business?"
        body="Tell us where you want to grow, and we'll come back with a clear plan for AI, SEO or both."
        primaryLabel="Book a Free Consultation"
        primaryHref="/contact"
        secondaryLabel="View Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
