"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

import { getLocalizedPath } from "@/i18n/paths";
import type { Locale } from "@/i18n";

export function LanguageSwitcher({
  onSwitch,
}: {
  onSwitch?: () => void;
}) {
  const currentLocale = useLocale();
  const locale: Locale = currentLocale === "en" ? "en" : "pt";
  const pathname = usePathname();
  const t = useTranslations("navigation");

  return (
    <div className="portfolio-language" role="group" aria-label={t("language")}>
      {(["pt", "en"] as const).map((targetLocale) => (
        <Link
          key={targetLocale}
          href={getLocalizedPath(pathname, targetLocale)}
          className="portfolio-language-link"
          aria-current={locale === targetLocale ? "page" : undefined}
          aria-label={targetLocale === "pt" ? "Português" : "English"}
          onClick={onSwitch}
        >
          {targetLocale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
