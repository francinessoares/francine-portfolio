import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

import { SocialLinks } from "@/components/portfolio/social-links";
import type { Locale } from "@/i18n";
import { getLocalizedSectionPath } from "@/i18n/paths";

export async function PortfolioFooter() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("footer");
  const contactLabel = locale === "pt" ? "Contato" : "Contact";

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-container portfolio-footer-inner">
        <div>
          <Link className="portfolio-brand" href={`/${locale}`}>
            <span className="portfolio-brand-mark" aria-hidden="true">
              &lt;/&gt;
            </span>
            <span>Francine Soares</span>
          </Link>
          <p className="portfolio-footer-note">{t("availability")}</p>
        </div>
        <div className="portfolio-footer-meta">
          <Link href={getLocalizedSectionPath(locale, "contact")}>
            {contactLabel}
          </Link>
          <span>
            © {new Date().getFullYear()} {t("copyright")}
          </span>
          <a href={`/${locale}#top`}>{t("backToTop")} ↑</a>
        </div>
        <SocialLinks
          emailLabel={locale === "pt" ? "E-mail" : "Email"}
          className="portfolio-footer-socials"
        />
      </div>
    </footer>
  );
}
