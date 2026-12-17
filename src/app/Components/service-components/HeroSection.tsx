import Image from "next/image";
import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";

import { urlFor } from "@/sanity/lib/image";
import type { HeroSectionData } from "@/types/servicePage";

export default function HeroSection({
  eyebrow,
  heading,
  description,
  image,
  infoCards,
  buttonText,
  buttonLink,
}: HeroSectionData) {
  return (
    <section className="relative isolate overflow-hidden bg-[#092B40] px-6 py-8 md:px-12 md:py-12 lg:px-30 lg:py-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#092B40_0%,#0B3049_48%,#10566A_100%)]" />

      {/* Soft teal glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_75%,rgba(19,185,197,0.18)_0%,transparent_55%)]" />

      {/* Diagonal background lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, transparent 0px, transparent 375px, rgba(72,157,183,0.18) 376px, transparent 377px)",
        }}
      />

      {/* Decorative circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-96 -bottom-152 h-300 w-300 rounded-full border border-[#2A8297]/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-60 -bottom-116 h-228 w-228 rounded-full border border-[#2A8297]/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-80 h-156 w-156 rounded-full border border-[#2A8297]/25"
      />

      {/* Hero content */}
      <div className="inner-container relative z-10 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        {/* Left content */}
        <div className="content-container h-full">
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>

          <h1 className="text-white!">{heading}</h1>

          <p className="mt-4! mb-6! text-white/75!">{description}</p>

          {buttonText && buttonLink && (
            <Button variant="primary" href={buttonLink}>
              {buttonText}
            </Button>
          )}
        </div>

        {/* Right image and cards */}
        {/* Right image and cards */}
        <div className="card-container w-full">
          {image?.asset && (
            <div className="relative aspect-4/3 w-full overflow-hidden">
              <Image
                src={urlFor(image).width(1200).url()}
                alt={image.alt || heading}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          )}

          {/* Information cards */}
          {/* Information Cards */}
<div className="mt-0 grid grid-cols-1  lg:grid-cols-2">
  {infoCards?.map((card, index) => (
    <div
      key={card._key || index}
      className="flex items-center justify-between  border border-white/15 bg-white/4 px-5 py-5 md:px-6"
    >
      {/* Card content */}
      <div className="min-w-0 flex-1">
        <h3 className="text-lg! font-medium! text-white!">
          {card.heading}
        </h3>

        <p className="mt-2! text-sm! leading-6! text-white/70!">
          {card.description}
        </p>
      </div>

      {/* Card logo */}
      {card.logo?.asset && (
        <div className="relative h-10 w-14 shrink-0">
          <Image
            src={urlFor(card.logo).width(200).url()}
            alt={card.logo.alt || card.heading}
            fill
            className="object-contain"
            sizes="56px"
          />
        </div>
      )}
    </div>
  ))}
</div>
        </div>
      </div>
    </section>
  );
}
