import Link from "next/link";
import { getLocale } from "next-intl/server";

export default async function LocalizedNotFound() {
  const locale = await getLocale();
  const isPortuguese = locale === "pt";

  return (
    <main id="main-content" className="portfolio-subpage portfolio-container">
      <p className="portfolio-eyebrow">404</p>
      <h1 className="portfolio-page-heading">
        {isPortuguese ? "Essa página não está por aqui." : "This page isn’t here."}
      </h1>
      <Link className="portfolio-text-link" href={`/${isPortuguese ? "pt" : "en"}`}>
        {isPortuguese ? "Voltar ao início" : "Back home"}
      </Link>
    </main>
  );
}
