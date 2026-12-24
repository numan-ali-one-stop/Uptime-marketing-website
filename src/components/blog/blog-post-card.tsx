import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { Card } from "@/components/ui/card";
import { formatPostDate, readingMinutes } from "@/data/blog";
import type { BlogPost } from "@/types/blog";

function BlogPostCard({
  post,
  headingLevel = "h2",
}: {
  post: BlogPost;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <Card className="h-full gap-0 overflow-hidden p-0">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur-sm">
            {post.category.name} · {post.subCategory.name}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="text-text-muted flex items-center gap-3 text-xs">
            <time dateTime={post.publishedAt}>
              {formatPostDate(post.publishedAt)}
            </time>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" />
              {readingMinutes(post)} min read
            </span>
          </div>
          <Heading className="font-heading text-text-primary text-lg leading-snug font-semibold md:text-xl">
            {post.title}
          </Heading>
          <p className="text-text-secondary text-sm">{post.excerpt}</p>
          <span className="text-accent mt-auto flex items-center gap-1.5 pt-2 text-sm font-medium">
            Read article
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Card>
    </Link>
  );
}

export { BlogPostCard };
