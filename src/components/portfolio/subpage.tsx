import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { ContactFormFromQuery } from "@/components/contact/contact-form-from-query";
import { ProjectCard } from "@/components/portfolio/project-card";
import { Card, TechBadge } from "@/components/portfolio/primitives";
import { siteConfig } from "@/config/site";
import { localizedSections, type PortfolioSection } from "@/i18n/paths";
import type { Locale } from "@/i18n";
import { translationArray } from "@/lib/translation-array";

type PortfolioSubpageProps = {
  locale: Locale;
  section: PortfolioSection;
};

const extraTechnologies = [
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Design Systems",
  "Jest",
  "CI/CD",
  "Docker",
  "Tailwind CSS",
];

export async function PortfolioSubpage({
  locale,
  section,
}: PortfolioSubpageProps) {
  const t = await getTranslations({ locale, namespace: `pages.${section}` });
  const homeT = await getTranslations({ locale, namespace: "home" });
  const projectsT = await getTranslations({ locale, namespace: "projects" });
  const pt = locale === "pt";
  const careerData = [
    { name: "Angular", duration: homeT("technologies.angular") },
    { name: "React", duration: homeT("technologies.react") },
    { name: "Next.js", duration: homeT("technologies.nextjs") },
    { name: "React Native", duration: homeT("technologies.reactNative") },
  ];
  const projectTechnologies = translationArray(projectsT.raw("technologies"));
  const corporateTechnologies = translationArray(
    projectsT.raw("corporateTechnologies"),
  );
  const skillGroups = [
    {
      title: homeT("skillsFrontEndTitle"),
      skills: translationArray(homeT.raw("skillsFrontEnd")),
    },
    {
      title: homeT("skillsWebMobileTitle"),
      skills: translationArray(homeT.raw("skillsWebMobile")),
    },
    {
      title: homeT("skillsSoftwareTitle"),
      skills: translationArray(homeT.raw("skillsSoftware")),
    },
    {
      title: homeT("skillsAiTitle"),
      skills: translationArray(homeT.raw("skillsAi")),
    },
  ];

  return (
    <main id="main-content" className="portfolio-subpage portfolio-container">
      <Link className="portfolio-back-link" href={`/${locale}`}>
        <ArrowLeft size={16} aria-hidden="true" />
        {pt ? "Voltar ao início" : "Back home"}
      </Link>
      <header className="portfolio-page-heading">
        <p className="portfolio-eyebrow">{t("eyebrow")}</p>
        <h1>{t("title")}</h1>
        <p className="portfolio-body">{t("description")}</p>
      </header>

      {section === "about" ? (
        <div className="portfolio-page-copy">
          <p className="portfolio-body">{homeT("aboutBody")}</p>
          <p className="portfolio-body">{homeT("aboutSecond")}</p>
          <h2>{homeT("skillsTitle")}</h2>
          <div className="portfolio-skill-groups">
            {skillGroups.map((group) => (
              <section className="portfolio-skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="portfolio-badge-list">
                  {group.skills.map((skill) => (
                    <TechBadge key={skill}>{skill}</TechBadge>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <p className="portfolio-skills-note">{homeT("skillsDevelopmentNote")}</p>
          <Link
            className="portfolio-text-link"
            href={`/${locale}/${localizedSections.experience[locale]}`}
          >
            {pt ? "Conhecer minha experiência" : "Explore my experience"}{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      {section === "experience" ? (
        <div className="portfolio-experience-page">
          <ol className="portfolio-timeline">
            {careerData.map((item, index) => (
              <li key={item.name} className="portfolio-timeline-item">
                <span className="portfolio-timeline-dot" aria-hidden="true" />
                <span className="portfolio-card-index">0{index + 1}</span>
                <h2>{item.name}</h2>
                <p>{item.duration}</p>
              </li>
            ))}
          </ol>
          <div className="portfolio-responsibilities">
            <h2>{t("responsibilitiesTitle")}</h2>
            <ul>
              {[1, 2, 3, 4].map((number) => (
                <li key={number}>{t(`responsibility${number}`)}</li>
              ))}
            </ul>
            <div className="portfolio-badge-list">
              {extraTechnologies.map((technology) => (
                <TechBadge key={technology}>{technology}</TechBadge>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {section === "projects" ? (
        <div className="portfolio-project-grid portfolio-subpage-projects">
          <ProjectCard
            title={homeT("evuflowTitle")}
            description={homeT("evuflowDescription")}
            sequence="01"
            category={pt ? "PRODUTO" : "PRODUCT"}
            focusLabel={projectsT("focusLabel")}
            focus={homeT("evuflowFocus")}
            stackLabel={projectsT("stackLabel")}
            technologies={projectTechnologies}
            href="https://www.evuflow.com.br"
            visitLabel={projectsT("visit")}
          />
          <ProjectCard
            title={homeT("corporateTitle")}
            description={homeT("corporateDescription")}
            sequence="02"
            category={pt ? "EXPERIÊNCIA CORPORATIVA" : "ENTERPRISE EXPERIENCE"}
            focusLabel={projectsT("focusLabel")}
            focus={homeT("corporateFocus")}
            stackLabel={projectsT("stackLabel")}
            technologies={corporateTechnologies}
          />
        </div>
      ) : null}

      {section === "experiments" ? (
        <div className="portfolio-experiments-grid portfolio-subpage-grid">
          {[
            homeT("experimentCss"),
            homeT("experimentAnimation"),
            homeT("experimentComponents"),
            homeT("experimentInteractions"),
            homeT("experimentAi"),
          ].map((item, index) => (
            <Card key={item} className="portfolio-experiment-card">
              <span className="portfolio-card-index">0{index + 1}</span>
              <h2>{item}</h2>
            </Card>
          ))}
          <p className="portfolio-empty-state">{t("empty")}</p>
        </div>
      ) : null}

      {section === "notes" ? (
        <div className="portfolio-empty-panel">
          <span className="portfolio-note-symbol" aria-hidden="true">
            {"{ }"}
          </span>
          <p>{t("empty")}</p>
        </div>
      ) : null}

      {section === "contact" ? (
        <div className="portfolio-contact-page">
          <section className="portfolio-contact-form-panel">
            <p className="portfolio-eyebrow">{pt ? "MENSAGEM" : "MESSAGE"}</p>
            <h2>{t("formHeading")}</h2>
            <Suspense
              fallback={
                <p className="portfolio-body">
                  {pt ? "Carregando formulário..." : "Loading form..."}
                </p>
              }
            >
              <ContactFormFromQuery />
            </Suspense>
          </section>
          <div className="portfolio-contact-channels">
            <a className="portfolio-contact-card" href={`mailto:${siteConfig.email}`}>
              <span className="portfolio-eyebrow">E-MAIL</span>
              <strong>{siteConfig.email}</strong>
              <span>{t("email")} ↗</span>
            </a>
            <a className="portfolio-contact-card" href={siteConfig.githubProfile} target="_blank" rel="noreferrer">
              <span className="portfolio-eyebrow">GITHUB</span>
              <strong>github.com/francinessoares</strong>
              <span>{t("github")} ↗</span>
            </a>
            <a className="portfolio-contact-card" href={siteConfig.linkedInProfile} target="_blank" rel="noreferrer">
              <span className="portfolio-eyebrow">LINKEDIN</span>
              <strong>Francine Soares</strong>
              <span>{t("linkedin")} ↗</span>
            </a>
          </div>
        </div>
      ) : null}
    </main>
  );
}
