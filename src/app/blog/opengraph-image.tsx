import { ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = "Blog | Uptime Marketing";
export const size = ogImageSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOgImage({
    eyebrow: "Blog & Insights",
    title: "Guides to AI, Search and Growth",
    subtitle: "Practical articles on AI agents, automation, SEO and AEO.",
  });
}
