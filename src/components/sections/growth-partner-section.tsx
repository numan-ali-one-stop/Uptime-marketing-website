import { RichText } from "@/components/blog/rich-text";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { GradientText } from "@/components/ui/gradient-text";
import { Section } from "@/components/ui/section";
import { homeGrowthPartner } from "@/data/home";
import { cn } from "@/lib/utils";

import { Checklist } from "./checklist";

function GrowthPartnerSection({ className }: { className?: string }) {
  return (
    <Section className={cn("bg-bg-base", className)}>
      <AnimatedGroup className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 flex-col items-start gap-5">
          <GradientText className="text-xs font-medium tracking-[0.2em] uppercase">
            {homeGrowthPartner.eyebrow}
          </GradientText>
          <h2>{homeGrowthPartner.title}</h2>
          <p className="text-base">
            <RichText text={homeGrowthPartner.body} />
          </p>
        </div>

        <div className="border-border bg-card rounded-2xl border p-6 shadow-[0_0_32px_-8px_var(--accent-glow)] md:p-8">
          <h3 className="text-text-primary mb-5 text-base font-semibold">
            {homeGrowthPartner.benefitsLabel}
          </h3>
          <Checklist items={homeGrowthPartner.benefits} />
        </div>
      </AnimatedGroup>
    </Section>
  );
}

export { GrowthPartnerSection };
