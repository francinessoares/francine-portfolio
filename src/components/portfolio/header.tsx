"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { IconButton } from "@/components/portfolio/primitives";
import { LanguageSwitcher } from "@/components/portfolio/language-switcher";
import type { Locale } from "@/i18n";
import { getLocalizedSectionPath } from "@/i18n/paths";

const navigation = [
  { id: "about", anchor: "about" },
  { id: "projects", anchor: "projects" },
  { id: "experiments", anchor: "experiments" },
  { id: "notes", anchor: "notes" },
] as const;

export function PortfolioHeader() {
  const selectedLocale = useLocale();
  const locale: Locale = selectedLocale === "en" ? "en" : "pt";
  const t = useTranslations("navigation");
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = navigation.map((item) => ({
    ...item,
    label: t(item.id),
  }));

  return (
    <header className="portfolio-header">
      <Link
        className="portfolio-brand"
        href={`/${locale}`}
        aria-label={
          locale === "pt" ? "Francine Soares — início" : "Francine Soares — home"
        }
      >
        <span className="portfolio-brand-mark" aria-hidden="true">
          &lt;/&gt;
        </span>
        <span className="portfolio-brand-copy">
          <strong>Francine Soares</strong>
          <small>Front-End Engineer</small>
        </span>
      </Link>

      <nav className="portfolio-desktop-nav" aria-label={t("mainNav")}>
        <Link href={`/${locale}`} className="portfolio-nav-link">
          {t("home")}
        </Link>
        {navLinks.map((item) => (
          <Link
            key={item.id}
            href={`/${locale}#${item.anchor}`}
            className="portfolio-nav-link"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="portfolio-header-actions">
        <LanguageSwitcher onSwitch={() => setMenuOpen(false)} />
        <IconButton
          type="button"
          className="portfolio-menu-toggle"
          label={menuOpen ? t("closeMenu") : t("menu")}
          aria-expanded={menuOpen}
          aria-controls="portfolio-mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </IconButton>
      </div>

      <nav
        id="portfolio-mobile-nav"
        className="portfolio-mobile-nav"
        aria-label={t("mainNav")}
        hidden={!menuOpen}
      >
        <Link href={`/${locale}`} onClick={() => setMenuOpen(false)}>
          {t("home")}
        </Link>
        {navLinks.map((item) => (
          <Link
            key={item.id}
            href={`/${locale}#${item.anchor}`}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href={getLocalizedSectionPath(locale, "contact")}
          onClick={() => setMenuOpen(false)}
        >
          {t("contact")}
        </Link>
      </nav>
    </header>
  );
}
