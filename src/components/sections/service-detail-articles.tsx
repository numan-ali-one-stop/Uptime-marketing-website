import { BlogPostCard } from "@/components/blog/blog-post-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPostsForService } from "@/data/blog";
import { cn } from "@/lib/utils";

/** Blog posts filed under this service. Renders nothing if there are none. */
function ServiceDetailArticles({
  serviceSlug,
  serviceTitle,
  className,
}: {
  serviceSlug: string;
  serviceTitle: string;
  className?: string;
}) {
  const posts = getPostsForService(serviceSlug);
  if (posts.length === 0) return null;

  return (
    <Section className={cn("bg-bg-surface", className)}>
      <SectionHeading
        eyebrow="From the blog"
        title={`Learn more about ${serviceTitle}`}
      />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogPostCard key={post.slug} post={post} headingLevel="h3" />
        ))}
      </div>
    </Section>
  );
}

export { ServiceDetailArticles };
