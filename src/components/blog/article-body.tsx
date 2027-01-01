import { RichText } from "@/components/blog/rich-text";
import type { BlogBlock, BlogPost, BlogSection } from "@/types/blog";

function Block({
  block,
  headingAs: Heading = "h3",
}: {
  block: BlogBlock;
  /** Level for in-section sub-headings; h4 when the section itself is an h3. */
  headingAs?: "h3" | "h4";
}) {
  switch (block.type) {
    case "paragraph":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "heading":
      return <Heading>{block.text}</Heading>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div className="border-border -mx-1 mb-6 overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead className="bg-bg-elevated">
              <tr>
                {block.head.map((cell, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="text-text-primary border-border border-b px-4 py-3 font-semibold"
                  >
                    <RichText text={cell.replace(/\*\*/g, "")} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-border border-b last:border-0">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th
                        key={c}
                        scope="row"
                        className="text-text-primary px-4 py-3 align-top font-medium"
                      >
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td
                        key={c}
                        className="text-text-secondary px-4 py-3 align-top"
                      >
                        <RichText text={cell} />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function ArticleSection({ section }: { section: BlogSection }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className="scroll-mt-28"
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </section>
  );
}

export const FAQ_SECTION_ID = "faqs";

/** The full article: intro, one <section> per H2, the FAQs, then closing sections. */
function ArticleBody({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-col gap-12">
      {post.intro.length > 0 ? (
        <div className="text-text-primary/90 text-lg [&_p]:text-lg">
          {post.intro.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      ) : null}

      {post.sections.map((section) => (
        <ArticleSection key={section.id} section={section} />
      ))}

      <section
        id={FAQ_SECTION_ID}
        aria-labelledby={`${FAQ_SECTION_ID}-heading`}
        className="scroll-mt-28"
      >
        <h2 id={`${FAQ_SECTION_ID}-heading`}>{post.faqTitle}</h2>
        <div className="flex flex-col gap-3">
          {post.faqs.map((faq) => (
            <div
              key={faq.question}
              className="border-border bg-bg-surface rounded-2xl border p-5"
            >
              <h3 className="!mt-0">{faq.question}</h3>
              <p>
                <RichText text={faq.answer} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {post.closingSections.map((section) => (
        <ArticleSection key={section.id} section={section} />
      ))}

      {post.cta ? (
        <aside className="border-accent/40 bg-bg-surface rounded-2xl border p-6 shadow-[0_0_32px_-8px_var(--accent-glow)] md:p-8">
          <p className="text-text-primary !mb-0 text-lg">
            <RichText text={post.cta} />
          </p>
        </aside>
      ) : null}
    </div>
  );
}

export { ArticleBody, Block };
