import Image from "next/image";
import { PortableText } from "next-sanity";
import type { BlogHeroSectionData } from "@/types/blog";
import Eyebrow from "../ui/Eyebrow";
import { urlFor } from "@/sanity/lib/image";
import AboutCTA from "../ui/AboutCTA";

export default function BlogHeroSection({
  eyebrow,
  heading,
  backgroundColor,
  descriptions,
  image,
  buttonLink,
  buttonText
}: BlogHeroSectionData) {
  return (
    <section
      className="px-6 md:px-12 lg:px-16 xl:px-24 py-16 md:py-20 lg:py-24"
      style={{
        backgroundColor: backgroundColor || "#ffffff",
      }}
    >
      <div className=" inner-container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 xl:gap-20">
        {/* Content */}
        <div className="content-container w-full max-w-3xl">
          <Eyebrow className="mb-5">{eyebrow}</Eyebrow>

          <h1 className="mb-5 max-w-170 text-4xl! md:text-5xl! lg:text-[52px]! leading-[1.12]! tracking-[-0.04em]! font-medium! text-[#172E50]!">
            {heading}
          </h1>

          {descriptions && (
            <div className="mt-4 hero-description">
              <PortableText value={descriptions} />
            </div>
          )}

          {buttonLink && buttonText && (
            <AboutCTA text={buttonText} href={buttonLink} />
          )}
        </div>

        {/* Image */}
        <div className=" image-container w-full">
          {image?.asset && (
            <div className="relative aspect-4/3 w-full overflow-hidden">
              <Image
                src={urlFor(image).width(1200).url()}
                alt={image.alt || heading || "Blog hero image"}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
