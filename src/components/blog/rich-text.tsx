import Link from "next/link";
import * as React from "react";

import type { RichText as RichTextValue } from "@/types/blog";

const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

const linkClassName =
  "text-accent font-medium underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent";

function renderBold(text: string, keyPrefix: string): React.ReactNode[] {
  return text
    .split(/\*\*([^*]+)\*\*/g)
    .map((part, i) =>
      i % 2 === 1 ? <strong key={`${keyPrefix}-${i}`}>{part}</strong> : part
    );
}

/** Renders `**bold**` and `[text](href)` markup from blog content. */
function RichText({ text }: { text: RichTextValue }) {
  const nodes: React.ReactNode[] = [];
  let last = 0;

  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));

    const [, label, href, bold] = match;
    const key = `t-${index}`;

    if (bold !== undefined) {
      // Bold text may itself contain links, e.g. **[label](/href)**.
      nodes.push(
        <strong key={key}>
          <RichText text={bold} />
        </strong>
      );
    } else if (/^(tel|mailto):/.test(href)) {
      nodes.push(
        <a key={key} href={href} className={linkClassName}>
          {renderBold(label, key)}
        </a>
      );
    } else if (href.startsWith("/")) {
      nodes.push(
        <Link key={key} href={href} className={linkClassName}>
          {renderBold(label, key)}
        </Link>
      );
    } else {
      nodes.push(
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {renderBold(label, key)}
        </a>
      );
    }
    last = index + match[0].length;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

export { RichText };
