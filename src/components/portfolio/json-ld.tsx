import { siteConfig, siteUrl } from "@/config/site";
import type { Locale } from "@/i18n";

export function PortfolioJsonLd({ locale }: { locale: Locale }) {
  const isPortuguese = locale === "pt";
  const personId = `${siteUrl}/#person`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/${locale}`,
        name: isPortuguese
          ? "Francine Soares — Front-End Engineer"
          : "Francine Soares — Front-End Engineer",
        inLanguage: isPortuguese ? "pt-BR" : "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        url: siteUrl,
        jobTitle: siteConfig.role,
        description: isPortuguese
          ? "Front-End Engineer com 7 anos de experiência em aplicações web e mobile, ampliando a atuação em engenharia de software e produtos digitais com IA."
          : "Front-End Engineer with 7 years of experience building web and mobile applications, expanding into software engineering and AI-powered products.",
        email: siteConfig.email,
        image: `${siteUrl}${siteConfig.portrait}`,
        sameAs: [siteConfig.githubProfile, siteConfig.linkedInProfile],
        knowsAbout: [
          "React",
          "Angular",
          "Next.js",
          "TypeScript",
          "Design Systems",
          "Web development",
          "Mobile development",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
