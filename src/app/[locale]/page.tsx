import type { Metadata } from "next";

import { HomePage } from "@/components/portfolio/home-page";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: { absolute: "Francine Soares — Front-End Engineer" },
    alternates: {
      canonical: `/${locale}`,
      languages: { "pt-BR": "/pt", en: "/en" },
    },
  };
}

export default function LocalizedHomePage() {
  return <HomePage />;
}
