import { blogPosts, getBlogPost } from "@/data/blog";
import { ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = "Uptime Marketing Blog";
export const size = ogImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  return renderOgImage({
    eyebrow: post ? `${post.category.name} · ${post.subCategory.name}` : "Blog",
    title: post?.title ?? "Uptime Marketing Blog",
    subtitle: post?.excerpt,
  });
}
