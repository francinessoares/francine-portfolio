import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Card, TechBadge } from "@/components/portfolio/primitives";

type ProjectCardProps = {
  title: string;
  description: string;
  sequence: string;
  category: string;
  focusLabel: string;
  focus: string;
  stackLabel: string;
  technologies: string[];
  href?: string;
  visitLabel?: string;
};

export function ProjectCard({
  title,
  description,
  sequence,
  category,
  focusLabel,
  focus,
  stackLabel,
  technologies,
  href,
  visitLabel,
}: ProjectCardProps) {
  return (
    <Card className="portfolio-project-card">
      <div className="portfolio-project-content">
        <div className="portfolio-project-meta">
          <span>{sequence}</span>
          <span>{category}</span>
        </div>
        <h3>{title}</h3>
        <p className="portfolio-body">{description}</p>
        <div className="portfolio-project-detail">
          <span className="portfolio-eyebrow">{focusLabel}</span>
          <p>{focus}</p>
        </div>
        <div className="portfolio-project-detail">
          <span className="portfolio-eyebrow">{stackLabel}</span>
          <div className="portfolio-badge-list">
            {technologies.map((technology) => (
              <TechBadge key={technology}>{technology}</TechBadge>
            ))}
          </div>
        </div>
        {href && visitLabel ? (
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-text-link portfolio-project-link"
          >
            {visitLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
