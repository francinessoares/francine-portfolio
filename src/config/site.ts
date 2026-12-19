export const siteConfig = {
  name: "Francine Soares",
  role: "Front-End Engineer",
  portrait: "/images/profile.webp",
  ogImage: "/images/profile.webp",
  githubProfile:
    process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/francinessoares",
  linkedInProfile:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ??
    "https://www.linkedin.com/in/francine-soares-5ba112124/",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "francinesoares22@gmail.com",
} as const;

export function resolveSiteUrl({
  configured = process.env.NEXT_PUBLIC_SITE_URL,
  vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL,
  nodeEnv = process.env.NODE_ENV,
}: {
  configured?: string;
  vercelProduction?: string;
  nodeEnv?: string;
} = {}) {
  const fromEnv = configured?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/+$/, "");
  }

  const fromVercel = vercelProduction?.trim();
  if (fromVercel) {
    return `https://${fromVercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  if (nodeEnv === "development") {
    return "http://localhost:3000";
  }

  return "https://francinesoares.dev";
}

export const siteUrl = resolveSiteUrl();

export const siteTitle = `${siteConfig.name} — Front-End Engineer | Web Engineering · AI-Powered Products`;
