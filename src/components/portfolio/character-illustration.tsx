import Image from "next/image";

export function CharacterIllustration({
  alt,
}: {
  alt: string;
}) {
  return (
    <div className="portfolio-character">
      <Image
        src="/illustrations/hero_person-hq.webp"
        alt={alt}
        width={1536}
        height={768}
        sizes="(max-width: 700px) 112vw, 100vw"
        quality={90}
        priority
        className="portfolio-character-image"
      />
    </div>
  );
}
