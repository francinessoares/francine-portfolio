import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  FlaskConical,
  Layers,
  Laptop,
  NotebookPen,
} from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { CharacterIllustration } from "@/components/portfolio/character-illustration";
import { ProjectCard } from "@/components/portfolio/project-card";
import {
  Button,
  SectionHeading,
} from "@/components/portfolio/primitives";
import { SocialLinks } from "@/components/portfolio/social-links";
import type { Locale } from "@/i18n";
import { getLocalizedSectionPath } from "@/i18n/paths";
import { translationArray } from "@/lib/translation-array";

export async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("home");
  const projectT = await getTranslations("projects");
  const isPortuguese = locale === "pt";

  return (
    <main id="main-content">
      <section id="top" className="portfolio-hero portfolio-container">
        <div className="portfolio-hero-copy">
          <p className="portfolio-eyebrow">{t("eyebrow")}</p>
          <h1>
            <span className="portfolio-hero-role">
              <span>{t("roleFirst")}</span>
              <span>{t("roleAccent")}</span>
            </span>
          </h1>
          <p className="portfolio-hero-subtitle">{t("heroSubtitle")}</p>
          <p className="portfolio-hero-positioning">{t("positioning")}</p>
          <p className="portfolio-hero-description">{t("description")}</p>
          <div className="portfolio-actions">
            <Button href={`/${locale}#projects`}>
              {t("projectsCta")} <ArrowRight size={17} aria-hidden="true" />
            </Button>
            <Button href={getLocalizedSectionPath(locale, "about")} variant="secondary">
              {t("aboutCta")}
            </Button>
          </div>
          <SocialLinks
            emailLabel={isPortuguese ? "E-mail" : "Email"}
            className="portfolio-hero-socials"
          />
        </div>
        <CharacterIllustration
          alt={t("portraitAlt")}
        />
        <a className="portfolio-scroll-cue" href="#projects">
          <ArrowDown size={16} aria-hidden="true" />
          {isPortuguese ? "Role para conhecer meu trabalho" : "Scroll to explore my work"}
        </a>
      </section>

      <section id="projects" className="portfolio-section portfolio-container">
        <SectionHeading
          eyebrow={t("projectsEyebrow")}
          title={t("projectsTitle")}
          description={t("projectsIntro")}
        />
        <div className="portfolio-project-grid">
          <ProjectCard
            title={t("evuflowTitle")}
            description={t("evuflowDescription")}
            sequence="01"
            category={isPortuguese ? "PRODUTO" : "PRODUCT"}
            focusLabel={projectT("focusLabel")}
            focus={t("evuflowFocus")}
            stackLabel={projectT("stackLabel")}
            technologies={translationArray(projectT.raw("technologies"))}
            href="https://www.evuflow.com.br"
            visitLabel={projectT("visit")}
          />
          <ProjectCard
            title={t("corporateTitle")}
            description={t("corporateDescription")}
            sequence="02"
            category={isPortuguese ? "EXPERIÊNCIA CORPORATIVA" : "ENTERPRISE EXPERIENCE"}
            focusLabel={projectT("focusLabel")}
            focus={t("corporateFocus")}
            stackLabel={projectT("stackLabel")}
            technologies={translationArray(projectT.raw("corporateTechnologies"))}
          />
        </div>
        <Link
          className="portfolio-text-link"
          href={getLocalizedSectionPath(locale, "projects")}
        >
          {t("allProjects")} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <section id="about" className="portfolio-section portfolio-container">
        <SectionHeading eyebrow={t("aboutEyebrow")} title={t("aboutTitle")} />
        <div className="portfolio-about-grid">
          <div className="portfolio-about-polaroid">
            <div className="portfolio-about-photo">
              <Image
                src="/images/profile.webp"
                alt={t("profilePhotoAlt")}
                fill
                sizes="(max-width: 700px) 250px, (max-width: 900px) 170px, 220px"
                quality={90}
                className="object-cover"
              />
            </div>
          </div>
          <div className="portfolio-about-copy">
            <p className="portfolio-body portfolio-about-body">{t("aboutBody")}</p>
            <Link
              className="portfolio-text-link portfolio-about-link"
              href={getLocalizedSectionPath(locale, "about")}
            >
              {t("experienceLink")} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="portfolio-about-facts">
            <div>
              <Laptop size={28} aria-hidden="true" />
              <span><strong>7 {isPortuguese ? "anos" : "years"}</strong>{isPortuguese ? "de experiência" : "of experience"}</span>
            </div>
            <div>
              <Code2 size={28} aria-hidden="true" />
              <span><strong>{isPortuguese ? "Web e Mobile" : "Web and Mobile"}</strong>{isPortuguese ? "React, Angular, Next.js e React Native" : "React, Angular, Next.js and React Native"}</span>
            </div>
            <div>
              <Layers size={28} aria-hidden="true" />
              <span><strong>{isPortuguese ? "Interesses" : "Interests"}</strong>{isPortuguese ? "Engenharia web e produtos com IA" : "Web engineering and AI-powered products"}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-lab-section portfolio-container">
        <Link
          id="experiments"
          className="portfolio-lab-card"
          href={getLocalizedSectionPath(locale, "experiments")}
        >
          <div className="portfolio-lab-copy">
            <div className="portfolio-lab-heading">
              <FlaskConical size={22} aria-hidden="true" />
              <SectionHeading eyebrow="" title={t("experimentsTitle")} />
            </div>
            <p>{t("experimentsIntro")}</p>
          </div>
          <div className="portfolio-lab-preview portfolio-lab-preview-code" aria-hidden="true">
            <Image
              src="/illustrations/lab-monitor.webp"
              alt=""
              fill
              sizes="(max-width: 700px) 100vw, 300px"
            />
          </div>
          <span className="portfolio-text-link">{t("viewExperiments")} <ArrowUpRight size={16} /></span>
        </Link>
        <Link
          id="notes"
          className="portfolio-lab-card"
          href={getLocalizedSectionPath(locale, "notes")}
        >
          <div className="portfolio-lab-copy">
            <div className="portfolio-lab-heading">
              <NotebookPen size={22} aria-hidden="true" />
              <SectionHeading eyebrow="" title={t("notesTitle")} />
            </div>
            <p>{t("notesIntro")}</p>
          </div>
          <div className="portfolio-lab-preview portfolio-lab-preview-notes" aria-hidden="true">
            <Image
              src="/illustrations/lab-notes.webp"
              alt=""
              fill
              sizes="(max-width: 700px) 100vw, 300px"
            />
          </div>
          <span className="portfolio-text-link">{t("viewNotes")} <ArrowUpRight size={16} /></span>
        </Link>
      </section>

      <section id="contact" className="portfolio-section portfolio-section-contact">
        <div className="portfolio-container portfolio-contact-grid">
          <SectionHeading
            eyebrow={t("contactEyebrow")}
            title={t("contactTitle")}
            description={t("contactIntro")}
          />
          <div className="portfolio-contact-links">
            <Button href={getLocalizedSectionPath(locale, "contact")}>
              {t("contactCta")} <ArrowRight size={17} aria-hidden="true" />
            </Button>
            <SocialLinks
              emailLabel={isPortuguese ? "E-mail" : "Email"}
              className="portfolio-contact-inline-socials"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
