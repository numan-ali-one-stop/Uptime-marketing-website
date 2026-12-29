import Link from "next/link";
import {
  Briefcase,
  Car,
  Cpu,
  GraduationCap,
  HeartPulse,
  Home,
  Rocket,
  ShoppingBag,
} from "lucide-react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { CTAButton } from "@/components/ui/cta-button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeIndustries } from "@/data/home";
import { cn } from "@/lib/utils";

/** Icons for the industries list, in order. */
const INDUSTRY_ICONS = [
  ShoppingBag,
  HeartPulse,
  Home,
  Car,
  Briefcase,
  GraduationCap,
  Cpu,
  Rocket,
];

function IndustriesSection({ className }: { className?: string }) {
  return (
    <Section className={cn("bg-bg-surface", className)}>
      <AnimatedGroup className="flex flex-col items-center">
        <SectionHeading
          eyebrow={homeIndustries.eyebrow}
          title={homeIndustries.title}
          subtitle={homeIndustries.intro}
          align="center"
        />

        <h3 className="text-text-primary mt-10 text-base font-semibold md:mt-12">
          {homeIndustries.listLabel}
        </h3>
        <ul className="mt-5 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeIndustries.industries.map((industry, i) => {
            const Icon = INDUSTRY_ICONS[i % INDUSTRY_ICONS.length];
            return (
              <li
                key={industry}
                className="border-border bg-card flex items-center gap-3 rounded-xl border px-4 py-4"
              >
                <span className="bg-accent/10 flex size-10 shrink-0 items-center justify-center rounded-lg">
                  <Icon className="text-accent size-5" aria-hidden="true" />
                </span>
                <span className="text-text-primary text-sm font-medium">
                  {industry}
                </span>
              </li>
            );
          })}
        </ul>

        <CTAButton asChild variant="primary" className="mt-10">
          <Link href={homeIndustries.cta.href}>{homeIndustries.cta.label}</Link>
        </CTAButton>
      </AnimatedGroup>
    </Section>
  );
}

export { IndustriesSection };
