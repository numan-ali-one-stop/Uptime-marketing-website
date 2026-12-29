import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Uptime Marketing",
  legalName: "Uptime Marketing",
  tagline: "Development, AI & Growth for Ambitious Brands",
  description:
    "Uptime Marketing is a technology and digital growth agency building web and mobile products, AI solutions, and full-funnel marketing for ambitious brands.",
  // The production domain. Hard-coded on purpose: canonical tags, OpenGraph
  // URLs, JSON-LD and the sitemap must always point here, whatever
  // environment the site is built in.
  url: "https://www.uptimemarketing.co.uk",
  // Contact details. Every mailto:, tel: and wa.me link on the site (header,
  // footer, contact page, floating WhatsApp button, JSON-LD) is built from these.
  email: "info@uptimemarketing.co.uk",
  /** E.164 format, used in tel: links and JSON-LD. */
  phone: "+447511243974",
  phoneDisplay: "+44 7511 243974",
  /** Digits only, international format, no "+" (for wa.me links). */
  whatsappNumber: "447511243974",
  // Business address: add the real one here when there is one. Until then it
  // is left out of the legal pages and JSON-LD rather than showing a placeholder.
  // address: "",
  businessHours: "Monday to Friday, 9:00 am to 6:00 pm UK time",
  social: [
    // TODO: replace with real social profile URLs
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/uptime-marketing",
      icon: "Linkedin",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/uptimemarketing",
      icon: "Facebook",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/uptimemarketing",
      icon: "Instagram",
    },
    { label: "X", href: "https://x.com/uptimemarketing", icon: "X" },
  ],
};
