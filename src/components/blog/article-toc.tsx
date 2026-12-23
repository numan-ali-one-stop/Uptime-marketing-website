"use client";

import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";

export type TocItem = { id: string; title: string };

/** Sticky "On this page" list that highlights the section being read. */
function ArticleToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = React.useState(items[0]?.id ?? "");

  React.useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Table of contents" className="hidden lg:block">
      <div className="sticky top-28 flex max-h-[calc(100vh-8rem)] flex-col gap-1 overflow-y-auto pr-2">
        <p className="text-text-muted mb-2 text-xs font-medium tracking-[0.1em] uppercase">
          On this page
        </p>
        {items.map((item) => (
          <Link
            key={item.id}
            href={`#${item.id}`}
            className={cn(
              "rounded-lg px-3 py-2 text-sm transition-colors",
              activeId === item.id
                ? "bg-bg-surface text-accent font-medium"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            {item.title}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export { ArticleToc };
