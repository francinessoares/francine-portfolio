export const htmlLang = {
  pt: "pt-BR",
  en: "en",
} as const;

export type Locale = keyof typeof htmlLang;
