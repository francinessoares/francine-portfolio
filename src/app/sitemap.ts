import type { MetadataRoute } from "next";

import { siteUrl } from "@/config/site";
import { localizedSections, type PortfolioSection } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedUrls: MetadataRoute.Sitemap = routing.locales.flatMap((locale) => [
    {
      url: `${siteUrl}/${locale}`,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...(Object.keys(localizedSections) as PortfolioSection[]).map((section) => ({
      url: `${siteUrl}/${locale}/${localizedSections[section][locale]}`,
      changeFrequency: "monthly" as const,
      priority: section === "projects" ? 0.8 : 0.6,
    })),
  ]);

  return localizedUrls;
}
