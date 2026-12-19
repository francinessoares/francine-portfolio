import type { ReactNode } from "react";
import Link from "next/link";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`portfolio-button portfolio-button-${variant} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}

export function IconButton({
  label,
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      {...props}
      type={props.type ?? "button"}
      aria-label={label}
      className={`portfolio-icon-button ${className}`.trim()}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`portfolio-badge ${className}`.trim()}>{children}</span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="portfolio-section-heading">
      {eyebrow ? <p className="portfolio-eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p className="portfolio-body">{description}</p> : null}
    </div>
  );
}

export function TechBadge({ children }: { children: ReactNode }) {
  return <Badge className="portfolio-tech-badge">{children}</Badge>;
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={`portfolio-card ${className}`.trim()}>{children}</article>
  );
}
