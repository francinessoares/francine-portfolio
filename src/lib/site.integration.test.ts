import { describe, expect, it } from "vitest";

import enMessages from "../../messages/en.json";
import ptMessages from "../../messages/pt.json";
import { resolveSiteUrl } from "@/config/site";
import { createPageMetadata, rootMetadata } from "@/lib/seo";

function collectKeys(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return prefix ? [prefix] : [];
  }

  return Object.entries(value).flatMap(([key, nested]) => {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    return collectKeys(nested, nextPrefix);
  });
}

describe("metadata", () => {
  it("defines canonical, social, and indexing metadata for a localized page", () => {
    const metadata = createPageMetadata({
      title: "Contato",
      description: "Fale com a Francine",
      path: "/pt/contato",
    });

    expect(metadata.title).toBe("Contato");
    expect(metadata.description).toBe("Fale com a Francine");
    expect(metadata.alternates?.canonical).toContain("/pt/contato");
    expect(metadata.openGraph?.title).toContain("Contato");
    expect(metadata.openGraph?.images).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          url: "/images/profile.webp",
          width: 768,
          height: 768,
        }),
      ]),
    );
    expect(metadata.robots).toEqual(
      expect.objectContaining({ index: true, follow: true }),
    );
    expect(metadata.twitter?.images).toEqual(
      expect.arrayContaining(["/images/profile.webp"]),
    );
  });

  it("declares the current favicon, general icon, and Apple touch icon", () => {
    expect(rootMetadata.icons).toEqual({
      icon: [
        { url: "/favicon.ico", type: "image/x-icon", sizes: "32x32" },
        { url: "/icon.png", type: "image/png", sizes: "192x192" },
      ],
      apple: [
        { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
      ],
    });
  });

  it("keeps the translation trees aligned between Portuguese and English", () => {
    expect(collectKeys(ptMessages).sort()).toEqual(
      collectKeys(enMessages).sort(),
    );
    expect(ptMessages.contactForm.submit).toBe("Enviar mensagem");
    expect(enMessages.contactForm.submit).toBe("Send message");
  });
});

describe("resolveSiteUrl", () => {
  it("uses the production domain when environment variables are unset", () => {
    expect(
      resolveSiteUrl({
        configured: "",
        vercelProduction: "",
        nodeEnv: "production",
      }),
    ).toBe("https://francinesoares.dev");
  });

  it("does not produce a localhost URL in production", () => {
    expect(
      resolveSiteUrl({
        configured: "",
        vercelProduction: "francinesoares.dev",
        nodeEnv: "production",
      }),
    ).toBe("https://francinesoares.dev");
  });
});
