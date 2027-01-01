import { Block } from "@/components/blog/article-body";
import { GradientText } from "@/components/ui/gradient-text";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import type { ServiceGuide } from "@/types/service-guide";

type ServiceDetailGuideProps = {
  guide: ServiceGuide;
  className?: string;
};

/** Long-form guide on a service page: h2 title, h3 per section, h4 sub-headings. */
function ServiceDetailGuide({ guide, className }: ServiceDetailGuideProps) {
  return (
    <Section className={cn("bg-bg-base", className)}>
      <article
        className={cn(
          "mx-auto max-w-3xl text-base leading-relaxed",
          "[&_h3]:mt-12 [&_h3]:mb-4 [&_h4]:mt-8 [&_h4]:mb-3",
          "[&_h4]:font-heading [&_h4]:text-text-primary [&_h4]:text-lg [&_h4]:font-semibold",
          "[&_p]:mb-4",
          "[&_ul]:mb-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
          "[&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
          "[&_li]:text-text-secondary [&_li]:pl-1",
          "[&_strong]:text-text-primary [&_strong]:font-semibold"
        )}
      >
        <GradientText className="text-xs font-medium tracking-[0.2em] uppercase">
          {guide.eyebrow}
        </GradientText>
        <h2 className="mt-4">{guide.title}</h2>

        {guide.intro.map((block, i) => (
          <Block key={i} block={block} headingAs="h4" />
        ))}

        {guide.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="scroll-mt-28"
          >
            <h3 id={`${section.id}-heading`}>{section.title}</h3>
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} headingAs="h4" />
            ))}
          </section>
        ))}
      </article>
    </Section>
  );
}

export { ServiceDetailGuide };
