"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { useEffect } from "react";

type LocalizedErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function LocalizedError({
  error,
  reset,
}: LocalizedErrorProps) {
  const locale = useLocale();
  const isPortuguese = locale === "pt";

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="portfolio-subpage portfolio-container">
      <p className="portfolio-eyebrow">500</p>
      <h1 className="portfolio-page-heading">
        {isPortuguese ? "Algo deu errado." : "Something went wrong."}
      </h1>
      <div className="portfolio-actions">
        <button
          type="button"
          className="portfolio-button portfolio-button-secondary"
          onClick={reset}
        >
          {isPortuguese ? "Tentar novamente" : "Try again"}
        </button>
        <Link
          className="portfolio-button portfolio-button-primary"
          href={`/${isPortuguese ? "pt" : "en"}`}
        >
          {isPortuguese ? "Voltar ao início" : "Back home"}
        </Link>
      </div>
    </main>
  );
}
