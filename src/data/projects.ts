import type { Project } from "@/types/projects";

/**
 * Real client projects only. `results` on these are facts stated on the sites
 * themselves (`resultsAreFacts`), not measured outcomes; drop that flag when
 * adding results you've actually measured. Images are screenshots of the live
 * sites in /public/images/portfolio.
 */
export const projects: Project[] = [
  {
    slug: "one-stop-tyres-247",
    title: "One Stop Tyres 24/7",
    client: "One Stop Tyres 24/7",
    category: "Web Development",
    industry: "Automotive & Mobile Tyre Services",
    thumbnail: "/images/portfolio/onestop-hero.jpg",
    heroImage: "/images/portfolio/onestop-hero.jpg",
    heroAlt: "One Stop Tyres 24/7 homepage with a coverage map of Greater Manchester",
    excerpt:
      "A lead-focused website for a 24/7 mobile tyre service, with instant quotes and local pages across Greater Manchester.",
    metaDescription:
      "See the website Uptime Marketing built for One Stop Tyres 24/7, a mobile tyre service with instant quotes and local pages across Greater Manchester.",
    challenge:
      "A driver with a flat tyre needs help now, and is usually searching on a phone at the side of the road. One Stop Tyres 24/7 needed a website that makes it immediately clear they come out day or night, shows whether they cover the driver's area, and makes getting help or a price as quick as possible.",
    solution:
      "We built a Next.js website around getting in touch: call and WhatsApp buttons sit at the top of the page, and an instant quote form collects the vehicle registration, tyre size and postcode, with the price sent back on WhatsApp. Each service has its own page, from mobile tyre fitting and puncture repair to jump starts and TPMS resets. Local pages and a coverage map take in towns across all ten Greater Manchester boroughs, and a blog and FAQ answer the questions drivers ask most.",
    results: [
      { metric: "230+", label: "Towns Covered" },
      { metric: "10", label: "Boroughs Served" },
      { metric: "7", label: "Tyre & Roadside Services" },
    ],
    resultsAreFacts: true,
    servicesUsed: ["web-app-development", "seo", "ui-ux-design"],
    techStack: ["Next.js", "React", "Vercel"],
    gallery: [
      "/images/portfolio/onestop-about.jpg",
      "/images/portfolio/onestop-services.jpg",
      "/images/portfolio/onestop-process.jpg",
    ],
    liveUrl: "https://onestoptyres247.co.uk/",
  },
  {
    slug: "road-heroes-247",
    title: "Road Heroes 247",
    client: "Road Heroes 247 LTD",
    category: "Web Development",
    industry: "Automotive & Mobile Tyre Services",
    thumbnail: "/images/portfolio/roadheroes-hero.jpg",
    heroImage: "/images/portfolio/roadheroes-hero.jpg",
    heroAlt: "Road Heroes 247 homepage showing a mobile tyre fitting job at night",
    excerpt:
      "A clean, trustworthy website for an emergency mobile tyre fitter serving homes, workplaces and roadsides across Greater Manchester.",
    metaDescription:
      "See the website Uptime Marketing built for Road Heroes 247, an emergency mobile tyre fitter serving homes, workplaces and roadsides in Greater Manchester.",
    challenge:
      "Drivers stuck with a flat, damaged or blown tyre need to know quickly who can reach them, what happens next, and whether they can trust the business turning up. Road Heroes 247 needed a website that answers those questions clearly and gets people calling, without overpromising on a safety-critical service.",
    solution:
      "We built a Next.js website that puts a call button front and centre and explains the service in plain language: a simple four-step process, clear pricing expectations and honest repair advice. Dedicated pages cover mobile tyre fitting, home tyre fitting, jump starts and locking nut removal, with local pages for the boroughs served. A gallery of real jobs builds trust, and motorway guidance tells drivers to reach a safe location before calling.",
    results: [
      { metric: "24/7", label: "Emergency Availability" },
      { metric: "10", label: "Primary Service Areas" },
      { metric: "9", label: "Major Routes Covered" },
    ],
    resultsAreFacts: true,
    servicesUsed: ["web-app-development", "seo", "ui-ux-design"],
    techStack: ["Next.js", "React", "Vercel"],
    gallery: [
      "/images/portfolio/roadheroes-services.jpg",
      "/images/portfolio/roadheroes-steps.jpg",
      "/images/portfolio/roadheroes-gallery.jpg",
    ],
    liveUrl: "https://road-heros-247.vercel.app/",
  },
  {
    slug: "mobile-tyre-runner",
    title: "Mobile Tyre Runner",
    client: "Mobile Tyre Runner",
    category: "Web Development",
    industry: "Automotive & Mobile Tyre Services",
    thumbnail: "/images/portfolio/mobiletyrerunner-hero.jpg",
    heroImage: "/images/portfolio/mobiletyrerunner-hero.jpg",
    heroAlt: "Mobile Tyre Runner homepage showing the 24 hour mobile tyre fitting van",
    excerpt:
      "A fast, call-first website for a 24 hour mobile tyre fitter, with WhatsApp quotes and local pages across Nottinghamshire and Lincolnshire.",
    metaDescription:
      "See the website Uptime Marketing built for Mobile Tyre Runner, a 24 hour mobile tyre fitter with WhatsApp quotes across Nottinghamshire and Lincolnshire.",
    challenge:
      "Mobile Tyre Runner covers two counties, day and night, and most of its customers are stranded drivers searching on a phone. The website had to show straight away that help is close, give a price quickly, and rank for searches in dozens of towns.",
    solution:
      "We built a lightweight website that puts the phone number and a WhatsApp button at the top of every page. An instant quote form collects the driver's registration, tyre size and postcode and sends them straight to WhatsApp, so the team can reply with a price. Each of the five services has its own page, and county and town pages cover 31 towns across Nottinghamshire and Lincolnshire. Real Google reviews, photos of recent jobs and a simple three-step process build trust before the call.",
    results: [
      { metric: "31", label: "Town Pages" },
      { metric: "2", label: "Counties Covered" },
      { metric: "5", label: "Tyre Services" },
    ],
    resultsAreFacts: true,
    servicesUsed: ["web-app-development", "seo", "ui-ux-design"],
    techStack: ["HTML", "CSS", "JavaScript", "Vercel"],
    gallery: [
      "/images/portfolio/mobiletyrerunner-services.jpg",
      "/images/portfolio/mobiletyrerunner-steps.jpg",
      "/images/portfolio/mobiletyrerunner-jobs.jpg",
    ],
    liveUrl: "https://mobiletyrerunner.com/",
  },
  {
    slug: "maxnet-labs",
    title: "MaxNet Labs",
    client: "MaxNet Labs",
    category: "Web Development",
    industry: "Web, Ecommerce & AI Agency",
    thumbnail: "/images/portfolio/maxnet-hero.jpg",
    heroImage: "/images/portfolio/maxnet-hero.jpg",
    heroAlt: "MaxNet Labs homepage with the headline One Team For The Website, The Store, The Ads And The AI",
    excerpt:
      "An immersive, story-led website for a web, ecommerce and AI agency, with an AI assistant built in that answers visitors' questions.",
    metaDescription:
      "See the website Uptime Marketing built for MaxNet Labs: an immersive, story-led agency site with 26 service pages and a built-in AI assistant.",
    challenge:
      "MaxNet Labs sells websites, online stores, AI tools and marketing, so its own website has to prove the point. It needed to stand out from template agency sites, explain six service lines without overwhelming visitors, and turn interest into conversations.",
    solution:
      "We built a Next.js website that tells the agency's story one scene at a time, with animated particle illustrations for each service, sound, and keyboard or tap controls to move back and forward. Each of the six service lines, from web and app development to ecommerce, AI, SEO, digital marketing and design, leads to its own section, with 26 dedicated service pages behind them. An AI assistant on every page answers questions about services and projects, and visitors can also reach the team on WhatsApp.",
    results: [
      { metric: "6", label: "Service Lines" },
      { metric: "26", label: "Service Pages" },
      { metric: "24/7", label: "AI Assistant" },
    ],
    resultsAreFacts: true,
    servicesUsed: ["web-app-development", "ui-ux-design", "ai-agents"],
    techStack: ["Next.js", "React", "Vercel"],
    gallery: [
      "/images/portfolio/maxnet-ecommerce.jpg",
      "/images/portfolio/maxnet-ai.jpg",
      "/images/portfolio/maxnet-assistant.jpg",
    ],
    liveUrl: "https://www.maxnetlabs.io/",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
