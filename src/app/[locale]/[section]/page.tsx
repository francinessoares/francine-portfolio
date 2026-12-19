import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { PortfolioSubpage } from "@/components/portfolio/subpage";
import {
  getPortfolioSection,
  localizedSections,
  type PortfolioSection,
} from "@/i18n/paths";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/i18n";
import { siteUrl } from "@/config/site";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    (Object.keys(localizedSections) as PortfolioSection[]).map((id) => ({
      locale,
      section: localizedSections[id][locale],
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[section]">): Promise<Metadata> {
  const { locale, section } = await params;
  if (locale !== "pt" && locale !== "en") notFound();

  const sectionId = getPortfolioSection(locale, section);
  if (!sectionId) notFound();

  const t = await getTranslations({
    locale,
    namespace: `pages.${sectionId}`,
  });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${siteUrl}/${locale}/${section}`,
      languages: {
        "pt-BR": `${siteUrl}/pt/${localizedSections[sectionId].pt}`,
        en: `${siteUrl}/en/${localizedSections[sectionId].en}`,
      },
    },
  };
}

export default async function LocalizedSectionPage({
  params,
}: PageProps<"/[locale]/[section]">) {
  const { locale, section } = await params;
  if (locale !== "pt" && locale !== "en") notFound();
  const sectionId = getPortfolioSection(locale, section);
  if (!sectionId) notFound();

  return <PortfolioSubpage locale={locale as Locale} section={sectionId} />;
}
