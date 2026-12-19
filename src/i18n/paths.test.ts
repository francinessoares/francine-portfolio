import { describe, expect, it } from "vitest";

import {
  getLegacyRedirectPath,
  getLocalizedSectionPath,
  getLocalizedPath,
  getPortfolioSection,
} from "@/i18n/paths";

describe("localized portfolio paths", () => {
  it("maps translated paths to the same section", () => {
    expect(getPortfolioSection("pt", "experimentos")).toBe("experiments");
    expect(getPortfolioSection("en", "experiments")).toBe("experiments");
    expect(getPortfolioSection("pt", "unknown")).toBeNull();
  });

  it("preserves the current section when switching language", () => {
    expect(getLocalizedPath("/pt/projetos", "en")).toBe("/en/projects");
    expect(getLocalizedPath("/en/experience", "pt")).toBe("/pt/experiencia");
  });

  it("sends the home page to the selected locale", () => {
    expect(getLocalizedPath("/pt", "en")).toBe("/en");
  });

  it("uses the localized slug for section links", () => {
    expect(getLocalizedSectionPath("pt", "contact")).toBe("/pt/contato");
    expect(getLocalizedSectionPath("en", "contact")).toBe("/en/contact");
  });

  it("redirects old URLs to their localized replacements", () => {
    expect(getLegacyRedirectPath("/projetos")).toBe("/pt/projetos");
    expect(getLegacyRedirectPath("/contato")).toBe("/pt/contato");
    expect(getLegacyRedirectPath("/unmapped")).toBeNull();
  });
});
