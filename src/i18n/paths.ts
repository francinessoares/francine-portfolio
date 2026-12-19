import type { Locale } from "@/i18n";

export const localizedSections = {
  about: { pt: "sobre", en: "about" },
  experience: { pt: "experiencia", en: "experience" },
  projects: { pt: "projetos", en: "projects" },
  experiments: { pt: "experimentos", en: "experiments" },
  notes: { pt: "notas", en: "notes" },
  contact: { pt: "contato", en: "contact" },
} as const;

export type PortfolioSection = keyof typeof localizedSections;

export function getLocalizedSectionPath(
  locale: Locale,
  section: PortfolioSection,
): string {
  return `/${locale}/${localizedSections[section][locale]}`;
}

const legacyRedirects = {
  "/servicos": "/pt",
  "/projetos": "/pt/projetos",
  "/sobre": "/pt/sobre",
  "/contato": "/pt/contato",
  "/stack": "/pt/experiencia",
} as const;

export function getLegacyRedirectPath(pathname: string): string | null {
  return legacyRedirects[pathname as keyof typeof legacyRedirects] ?? null;
}

export function getPortfolioSection(
  locale: Locale,
  slug: string,
): PortfolioSection | null {
  return (
    (Object.keys(localizedSections) as PortfolioSection[]).find(
      (section) => localizedSections[section][locale] === slug,
    ) ?? null
  );
}

export function getLocalizedPath(
  pathname: string,
  targetLocale: Locale,
): string {
  const [, , currentSlug, ...rest] = pathname.split("/");
  const section = currentSlug
    ? (Object.keys(localizedSections) as PortfolioSection[]).find(
        (id) =>
          localizedSections[id].pt === currentSlug ||
          localizedSections[id].en === currentSlug,
      )
    : undefined;

  if (!section) {
    return `/${targetLocale}${currentSlug ? `/${[currentSlug, ...rest].join("/")}` : ""}`;
  }

  const targetSlug = localizedSections[section][targetLocale];
  return `/${targetLocale}/${targetSlug}${rest.length ? `/${rest.join("/")}` : ""}`;
}
