"use client";

import { useLocale } from "next-intl";
import { useEffect } from "react";

export function LocaleDocument() {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  return null;
}
