import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import "../globals.css";

import { PortfolioFooter } from "@/components/portfolio/footer";
import { PortfolioHeader } from "@/components/portfolio/header";
import { LocaleDocument } from "@/components/portfolio/locale-document";
import { PortfolioJsonLd } from "@/components/portfolio/json-ld";
import { routing } from "@/i18n/routing";
import { htmlLang, type Locale } from "@/i18n";
import { rootMetadata } from "@/lib/seo";
import { siteConfig, siteUrl } from "@/config/site";
import { inter, jetBrainsMono, nunitoSans } from "@/app/fonts";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
} as const;

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const title =
    locale === "pt"
      ? "Francine Soares — Front-End Engineer"
      : "Francine Soares — Front-End Engineer";
  const description =
    locale === "pt"
      ? "Front-End Engineer com 7 anos de experiência em aplicações web e mobile, conectando engenharia, arquitetura de interfaces e experiência do usuário. Explorando produtos digitais com IA."
      : "Front-End Engineer with 7 years of experience building web and mobile applications, connecting engineering, interface architecture, and user experience while exploring AI-powered products.";

  return {
    ...rootMetadata,
    title: { default: title, template: `%s | ${siteConfig.name}` },
    description,
    openGraph: {
      ...rootMetadata.openGraph,
      type: "website",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      siteName: siteConfig.name,
      title,
      description,
      url: `${siteUrl}/${locale}`,
      images: [siteConfig.ogImage],
    },
    twitter: {
      ...rootMetadata.twitter,
      title,
      description,
      images: [siteConfig.ogImage],
    },
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        "pt-BR": `${siteUrl}/pt`,
        en: `${siteUrl}/en`,
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  const supportedLocale: Locale = locale;

  return (
    <html
      lang={htmlLang[supportedLocale]}
      className={`dark font-sans antialiased ${nunitoSans.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="bg-surface text-foreground">
        <PortfolioJsonLd locale={supportedLocale} />
        <NextIntlClientProvider messages={messages}>
          <LocaleDocument />
          <div className="portfolio-shell">
            <a className="portfolio-skip-link" href="#main-content">
              {locale === "pt" ? "Pular para o conteúdo" : "Skip to content"}
            </a>
            <PortfolioHeader />
            {children}
            <PortfolioFooter />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
