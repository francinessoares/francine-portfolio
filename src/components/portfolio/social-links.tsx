import { Mail } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { siteConfig } from "@/config/site";

type SocialLinksProps = {
  emailLabel: string;
  className?: string;
};

export function SocialLinks({ emailLabel, className = "" }: SocialLinksProps) {
  return (
    <div className={`portfolio-social-links ${className}`.trim()}>
      <a href={siteConfig.githubProfile} target="_blank" rel="noreferrer">
        <GitHubIcon className="size-[15px]" />
        GitHub
      </a>
      <a href={siteConfig.linkedInProfile} target="_blank" rel="noreferrer">
        <LinkedInIcon className="size-[15px]" />
        LinkedIn
      </a>
      <a href={`mailto:${siteConfig.email}`}>
        <Mail size={15} aria-hidden="true" />
        {emailLabel}
      </a>
    </div>
  );
}
