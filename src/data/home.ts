/**
 * Homepage copy, from the SEO team's "Homepage" document. Text fields may use
 * `**bold**` and `[text](href)` markup where they are rendered with RichText.
 */

export const homeHero = {
  eyebrow: "Technology & Digital Growth",
  titleLead: "Web Development, SEO and",
  titleHighlight: "Digital Marketing Agency",
  paragraphs: [
    "[Uptime Marketing](/) is a digital marketing and web development agency working with businesses around the world. Our developers, designers and SEO specialists work as one team, so your website, your search rankings and your campaigns support each other and bring in more leads.",
    "Whether you need a new website, a mobile app, better rankings on Google or a marketing plan that produces real enquiries, you get one team, one plan and one point of contact.",
  ],
  primaryCta: { label: "Book a free consultation", href: "/contact" },
  secondaryCta: { label: "Explore our services", href: "/services" },
};

export const homeWhy = {
  eyebrow: "Why choose us",
  title: "Why businesses choose Uptime Marketing",
  intro:
    "Most businesses end up managing separate suppliers for their website, SEO, ads and design, and the pieces rarely line up. Working with one team removes that gap.",
  points: [
    {
      title: "One team, one plan",
      description:
        "Developers, designers and marketers work from the same brief, so you deal with one agency instead of five suppliers.",
    },
    {
      title: "Built around your goals",
      description:
        "We start with your targets and constraints, not a fixed package.",
    },
    {
      title: "Works where you are",
      description:
        "Projects run fully remotely, with calls and updates scheduled around your time zone.",
    },
    {
      title: "Senior specialists",
      description:
        "The team has shipped production software, run real ad budgets and managed technical SEO.",
    },
    {
      title: "Support after launch",
      description: "We monitor, fix and improve as your business grows.",
    },
  ],
};

export const homeServices = {
  eyebrow: "Services",
  title: "Our SEO, web development and digital marketing services",
  intro:
    "Choose one service or combine several. We work remotely with clients worldwide, and every channel is measured against leads and revenue.",
  /** In display order; `category` is the service category slug. */
  items: [
    {
      category: "development",
      title: "Web and app development",
      body: "We [design](/services/development) and build fast, mobile-first websites, web apps and mobile apps around how your business works. Every build is set up for search from day one, with clean page structure, quick loading and tracking in place, so it can be found as well as used.",
    },
    {
      category: "seo-search",
      title: "SEO services",
      body: "Our [SEO](/services/seo-search) work combines technical fixes, content and local search in one plan: site audits and indexing, on-page optimisation, Google Business Profile management and link building. We also structure your content so AI tools such as ChatGPT and Google AI Overviews can understand and cite your business.",
    },
    {
      category: "digital-marketing",
      title: "Digital marketing and social media management",
      body: "We plan and run [social media](/services/digital-marketing), paid advertising and content as one connected campaign. You get a consistent posting schedule, ads built around your best customers and monthly reports on leads and cost per lead, not just likes and followers.",
    },
    {
      category: "ai-solutions",
      title: "AI solutions and business automation",
      body: "We build [AI agents](/services/ai-solutions) and automations for tasks such as handling customer enquiries, reporting and internal workflows, so your team spends less time on repetitive work and makes fewer manual errors.",
    },
    {
      category: "design-creative",
      title: "Branding and UI/UX design",
      body: "From logos and [brand identity](/services/design-creative) to graphic design and app interfaces, we create one consistent look across your website, social media and marketing, so your business looks professional wherever customers find it.",
    },
  ],
};

export const homeProcess = {
  title: "How we work",
  steps: [
    {
      title: "Discover",
      description:
        "We start by understanding your business, your customers, your goals and any limits on budget, time or existing systems.",
    },
    {
      title: "Plan",
      description:
        "We turn that into a clear, prioritised plan, so the work with the biggest impact comes first.",
    },
    {
      title: "Build",
      description:
        "We design and build with regular check-ins, so you see progress and there are no surprises at launch.",
    },
    {
      title: "Grow",
      description:
        "After launch we track rankings, traffic and leads and keep improving, so gains build over time instead of fading.",
    },
  ],
};

export const homeIndustries = {
  eyebrow: "Industries We Help",
  title: "Digital Solutions for Businesses Across Different Industries",
  intro:
    "Every industry has different challenges, customers and growth opportunities. Uptime Marketing provides web development, SEO, digital marketing and AI solutions designed around the needs of different businesses.",
  listLabel: "Industries we work with:",
  industries: [
    "E-commerce and Retail",
    "Healthcare and Medical",
    "Real Estate and Property",
    "Automotive and Transportation",
    "Professional Services",
    "Education and Training",
    "Technology and SaaS",
    "Startups and Small Businesses",
  ],
  cta: { label: "Find the Right Solution for Your Business", href: "/contact" },
};

export const homeGrowthPartner = {
  eyebrow: "Why Your Business Needs a Digital Growth Partner",
  title: "Bring Your Business Technology and Marketing Together",
  body: "Managing your website, search visibility and marketing through separate providers can make it difficult to maintain a consistent strategy. A connected approach helps every part of your digital presence work towards the same business objectives. With Uptime Marketing, you can bring development, [SEO](/services/seo-search/seo), digital marketing, design and automation together under one plan.",
  benefitsLabel: "Key benefits:",
  benefits: [
    "Consistent brand experience",
    "Better coordination between services",
    "Connected marketing and development strategies",
    "More efficient business workflows",
    "A clear focus on business objectives",
  ],
};

export const homeFaqTitle = "Frequently Asked Questions About Uptime Marketing";

/** Alt text and description for the homepage hero image, from the SEO team. */
export const homeHeroImage = {
  alt: "Uptime Marketing digital growth and web development services",
  description:
    "Digital marketing, web development, SEO, AI solutions and creative design services by Uptime Marketing.",
};
