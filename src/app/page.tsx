import type { Metadata } from "next";

import { AiSection } from "@/components/sections/ai-section";
import { DesignCreativeSection } from "@/components/sections/design-creative-section";
import { DevelopmentSection } from "@/components/sections/development-section";
import { DigitalMarketingSection } from "@/components/sections/digital-marketing-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { GrowthPartnerSection } from "@/components/sections/growth-partner-section";
import { Hero } from "@/components/sections/hero";
import { IndustriesSection } from "@/components/sections/industries-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { SeoSection } from "@/components/sections/seo-section";
import { ServicesOverview } from "@/components/sections/services-overview";
import { WhyUptime } from "@/components/sections/why-uptime";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/data/faqs";
import {
  homeFaqTitle,
  homeHero,
  homeHeroImage,
  homeProcess,
} from "@/data/home";
import { pagePhotos } from "@/data/photos";
import { siteConfig } from "@/data/site";
import {
  faqSchema,
  imageObjectSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";

const description =
  "Uptime Marketing is a web development, SEO and digital marketing agency. Our developers, designers and SEO specialists work as one team to bring you more leads.";
const title = `${homeHero.titleLead} ${homeHero.titleHighlight}`;

export const metadata: Metadata = {
  title: { absolute: `${title} | ${siteConfig.name}` },
  description,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        schema={[
          organizationSchema(),
          websiteSchema(),
          imageObjectSchema({
            url: pagePhotos.homeHero.src,
            alt: homeHeroImage.alt,
            description: homeHeroImage.description,
          }),
          faqSchema(faqs),
        ]}
      />

      <Hero />
      <WhyUptime />
      <ServicesOverview />
      <DevelopmentSection />
      <AiSection />
      <SeoSection />
      <DigitalMarketingSection />
      <DesignCreativeSection />
      <ProcessTimeline
        eyebrow=""
        title={homeProcess.title}
        steps={homeProcess.steps}
        className="bg-bg-base"
      />
      <IndustriesSection />
      <GrowthPartnerSection />
      <PortfolioSection />
      <FaqSection title={homeFaqTitle} />
      <FinalCtaSection className="bg-bg-surface" />
    </>
  );
}
