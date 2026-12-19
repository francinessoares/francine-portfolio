import { getLocale } from "next-intl/server";

export default async function LocalizedLoading() {
  const locale = await getLocale();

  return (
    <main
      className="portfolio-subpage portfolio-container"
      aria-busy="true"
      aria-live="polite"
    >
      <p className="portfolio-eyebrow">
        {locale === "pt" ? "CARREGANDO" : "LOADING"}
      </p>
    </main>
  );
}
