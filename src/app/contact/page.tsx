import type { Metadata } from "next";
import Link from "next/link";

import { ContactFormLoader } from "@/components/sections/contact-form-loader";
import { ContactInfo } from "@/components/sections/contact-info";
import { ContactMap } from "@/components/sections/contact-map";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { pagePhotos } from "@/data/photos";
import { JsonLd } from "@/components/seo/json-ld";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { CTAButton } from "@/components/ui/cta-button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import type { Faq } from "@/types/faqs";

const description =
  "Get in touch with Uptime Marketing for a free consultation on your next web, AI, SEO, marketing or design project. We usually reply within one business day.";

export const metadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: { canonical: `${siteConfig.url}/contact` },
  openGraph: {
    title: `Contact Us | ${siteConfig.name}`,
    description,
    url: `${siteConfig.url}/contact`,
    images: ["/opengraph-image"],
  },
  twitter: {
    title: `Contact Us | ${siteConfig.name}`,
    description,
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Us",
  description,
  url: `${siteConfig.url}/contact`,
};

const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}`;

const CONTACT_FAQS: Faq[] = [
  {
    question: "How quickly will you respond?",
    answer:
      "We usually reply within one business day. Messages sent at weekends are picked up on the next working day.",
  },
  {
    question: "Is there a minimum project size?",
    answer:
      "It depends on the service and scope. Share your goals and budget, and we'll tell you honestly whether we're a good fit.",
  },
  {
    question: "Do you work with clients outside the UK?",
    answer:
      "Yes. We work with clients internationally and arrange calls around your time zone.",
  },
  {
    question: "Can you sign an NDA before we share project details?",
    answer:
      "Yes, we can discuss an NDA before you share confidential information. Mention it in your first message and keep sensitive details out of the form.",
  },
  {
    question: "What should I include in my inquiry?",
    answer:
      "Tell us about your business, the problem you want solved, your ideal timeline and a rough budget. A link to your current website also helps.",
  },
];

const NEXT_STEPS = [
  "We receive your inquiry.",
  "Our team reviews your requirements.",
  "We arrange a discovery call.",
  "We discuss a suitable strategy and next steps.",
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Contact Us", url: `${siteConfig.url}/contact` },
          ]),
          contactPageSchema,
          organizationSchema(),
        ]}
      />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        eyebrow="Contact Us"
        title="Contact Our Digital Marketing and Technology Agency"
        subtitle={
          <>
            Planning a website, app,{" "}
            <Link
              href="/services/ai-solutions"
              className="text-accent font-medium underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              AI solution
            </Link>{" "}
            or marketing campaign? Tell us what you want to achieve and
            we&apos;ll arrange a free consultation. We usually reply within one
            business day.
          </>
        }
        photo={pagePhotos.contact}
        actions={
          <>
            <CTAButton asChild variant="primary">
              <Link href="#contact-form">Request a Free Consultation</Link>
            </CTAButton>
            <CTAButton asChild variant="secondary">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </CTAButton>
          </>
        }
      />

      <Section className="bg-bg-surface">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div id="contact-form" className="scroll-mt-24 lg:col-span-2">
            <h2>Send Us a Message</h2>
            <p className="mt-2 mb-8 text-base">
              Fill out the form and we&apos;ll get back to you shortly.
            </p>
            <ContactFormLoader />
          </div>

          <div>
            <h2 className="mb-6">Speak to Uptime Marketing Directly</h2>
            <ContactInfo />
          </div>
        </div>
      </Section>

      <Section className="bg-bg-base">
        <SectionHeading
          title="What Happens After You Contact Us?"
          align="center"
          className="mx-auto"
        />
        <AnimatedGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-6">
          {NEXT_STEPS.map((step, i) => (
            <div
              key={step}
              className="border-border bg-card flex h-full flex-col gap-4 rounded-2xl border p-6"
            >
              <span className="bg-accent/10 text-accent font-heading flex size-10 items-center justify-center rounded-full text-sm font-bold">
                {i + 1}
              </span>
              <h3 className="text-base">
                <span className="text-text-muted block text-xs font-medium tracking-[0.1em] uppercase">
                  Step {i + 1}
                </span>
                <span className="mt-1 block">{step}</span>
              </h3>
            </div>
          ))}
        </AnimatedGroup>
      </Section>

      <ContactMap className="bg-bg-surface" />

      <FaqSection
        faqs={CONTACT_FAQS}
        eyebrow="FAQs"
        title="Questions Before You Contact Us"
        className="bg-bg-base"
      />

      <FinalCtaSection
        heading="Prefer to Talk? Book a Free Consultation"
        body="Skip the form and message us to arrange a call. We'll talk through your project and suggest sensible next steps."
        primaryLabel="Book a Call"
        primaryHref={whatsappHref}
        secondaryLabel={`Email us at ${siteConfig.email}`}
        secondaryHref={`mailto:${siteConfig.email}`}
        className="bg-bg-surface"
      />
    </>
  );
}
