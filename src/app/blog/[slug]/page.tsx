import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock, FolderOpen } from "lucide-react";

import { ArticleBody, FAQ_SECTION_ID } from "@/components/blog/article-body";
import { ArticleToc } from "@/components/blog/article-toc";
import { BlogPostCard } from "@/components/blog/blog-post-card";
import { plainText } from "@/components/blog/rich-text";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { CTAButton } from "@/components/ui/cta-button";
import { Section } from "@/components/ui/section";
import {
  blogPosts,
  formatPostDate,
  getBlogPost,
  readingMinutes,
} from "@/data/blog";
import { siteConfig } from "@/data/site";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

// Every post is pre-rendered; unknown slugs are a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Blog" };

  const url = `${siteConfig.url}/blog/${post.slug}`;

  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url,
      siteName: siteConfig.name,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category.name,
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const postUrl = `${siteConfig.url}/blog/${post.slug}`;
  const serviceHref = `/services/${post.category.slug}/${post.subCategory.slug}`;
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const toc = [
    ...post.sections.map(({ id, title }) => ({ id, title })),
    { id: FAQ_SECTION_ID, title: "FAQs" },
    ...post.closingSections.map(({ id, title }) => ({ id, title })),
  ];

  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Blog", url: `${siteConfig.url}/blog` },
            { name: post.title, url: postUrl },
          ]),
          blogPostingSchema(post),
          faqSchema(
            post.faqs.map((faq) => ({ ...faq, answer: plainText(faq.answer) }))
          ),
        ]}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.subCategory.name },
        ]}
        eyebrow={`${post.category.name} · ${post.subCategory.name}`}
        title={post.title}
        subtitle={post.excerpt}
        photo={post.cover}
        photoClassName="aspect-[16/10]"
      />

      <div className="border-border bg-bg-surface border-y">
        <div className="text-text-secondary mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 text-sm sm:px-6 lg:px-8">
          <span className="flex items-center gap-2">
            <CalendarDays className="size-4" aria-hidden="true" />
            <time dateTime={post.publishedAt}>
              {formatPostDate(post.publishedAt)}
            </time>
          </span>
          <span className="flex items-center gap-2">
            <Clock className="size-4" aria-hidden="true" />
            {readingMinutes(post)} min read
          </span>
          <span className="flex items-center gap-2">
            <FolderOpen className="size-4" aria-hidden="true" />
            <Link
              href={`/services/${post.category.slug}`}
              className="hover:text-accent transition-colors"
            >
              {post.category.name}
            </Link>
            /
            <Link
              href={serviceHref}
              className="hover:text-accent transition-colors"
            >
              {post.subCategory.name}
            </Link>
          </span>
          <span>By {siteConfig.name}</span>
        </div>
      </div>

      <div className="bg-bg-base">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:px-6 md:py-16 lg:grid-cols-[260px_1fr] lg:gap-14 lg:px-8">
          <ArticleToc items={toc} />

          <article
            className={cn(
              "max-w-3xl min-w-0 text-base leading-relaxed",
              "[&_h2]:mb-5 [&_h3]:mt-8 [&_h3]:mb-3",
              "[&_p]:mb-4 [&_p:last-child]:mb-0",
              "[&_ul]:mb-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
              "[&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
              "[&_li]:text-text-secondary [&_li]:pl-1",
              "[&_strong]:text-text-primary [&_strong]:font-semibold"
            )}
          >
            <ArticleBody post={post} />

            <aside className="border-accent/30 bg-bg-surface mt-14 flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <div className="flex flex-col gap-1">
                <p className="text-text-muted !mb-0 text-xs font-medium tracking-[0.15em] uppercase">
                  Related service
                </p>
                <p className="font-heading text-text-primary !mb-0 text-lg font-semibold">
                  {post.subCategory.name} by {siteConfig.name}
                </p>
              </div>
              <CTAButton asChild variant="primary" className="w-fit shrink-0">
                <Link href={serviceHref}>
                  Explore {post.subCategory.name}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </CTAButton>
            </aside>
          </article>
        </div>
      </div>

      {otherPosts.length > 0 ? (
        <Section className="bg-bg-surface">
          <h2 className="mb-8">More from the blog</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherPosts.map((other) => (
              <BlogPostCard key={other.slug} post={other} headingLevel="h3" />
            ))}
          </div>
        </Section>
      ) : null}

      <FinalCtaSection
        heading="Want help putting this into practice?"
        body="Book a free consultation and we'll show you where it will make the biggest difference for your business."
        primaryLabel="Book a Free Consultation"
        primaryHref="/contact"
        secondaryLabel="Read More Articles"
        secondaryHref="/blog"
      />
    </>
  );
}
