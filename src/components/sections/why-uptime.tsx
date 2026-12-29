import {
  Compass,
  Globe2,
  LifeBuoy,
  Medal,
  Target,
  Users,
  Wrench,
} from "lucide-react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeWhy } from "@/data/home";

/** Short value cards, also shown on the Services page. */
export const WHY_UPTIME_VALUES = [
  {
    icon: Wrench,
    title: "Custom Solutions",
    description:
      "We design and build every solution around your specific goals and constraints, not a one-size-fits-all template.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Our team brings hands-on, senior-level experience across development, AI, design and growth marketing.",
  },
  {
    icon: Compass,
    title: "Strategic Approach",
    description:
      "Every recommendation we make ties back to a clear business outcome, not best practice for its own sake.",
  },
  {
    icon: LifeBuoy,
    title: "Long-Term Support",
    description:
      "We stay involved after launch — monitoring, optimizing and supporting your systems as your business grows.",
  },
];

/** Icons for the homepage "Why choose us" points, in order. */
const WHY_ICONS = [Users, Target, Globe2, Medal, LifeBuoy];

function WhyUptime() {
  return (
    <Section className="bg-bg-surface">
      <SectionHeading
        eyebrow={homeWhy.eyebrow}
        title={homeWhy.title}
        subtitle={homeWhy.intro}
        align="center"
        className="mx-auto"
      />

      <AnimatedGroup className="mt-10 flex flex-wrap justify-center gap-5 md:mt-14 lg:gap-6">
        {homeWhy.points.map((point, i) => {
          const Icon = WHY_ICONS[i % WHY_ICONS.length];
          return (
            <div
              key={point.title}
              className="basis-full sm:basis-[calc(50%-0.625rem)] lg:basis-[calc((100%-3rem)/3)]"
            >
              <Card className="h-full gap-3 p-6">
                <Icon className="text-accent size-8" aria-hidden="true" />
                <h3 className="font-heading text-text-primary mt-1 text-sm font-semibold tracking-[0.1em] uppercase">
                  {point.title}
                </h3>
                <p className="text-sm">{point.description}</p>
              </Card>
            </div>
          );
        })}
      </AnimatedGroup>
    </Section>
  );
}

export { WhyUptime };
