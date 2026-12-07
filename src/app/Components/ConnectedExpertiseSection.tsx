
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Eyebrow from "./ui/Eyebrow";
import FadeUp from "./animations/FadeUp";

export type ExpertiseCard = {
  number: string;
  title: string;
  description: string;
  linkText: string;
  link: string;
};

export type FeaturedExpertise = {
  eyebrow: string;
  title: string;
  description: string;
  links: {
    text: string;
    href: string;
  }[];
};

type ConnectedExpertiseSectionProps = {
  eyebrow: string;
  heading: string;
  description: string;
  cards: ExpertiseCard[];
  featured?: FeaturedExpertise;
  className?: string;
};

export default function ConnectedExpertiseSection({
  eyebrow,
  heading,
  description,
  cards,
  featured,
  className = "",
}: ConnectedExpertiseSectionProps) {
  return (
    <section
      className={`bg-mist px-6 py-12 md:px-12 md:py-16 lg:px-30 lg:py-24 ${className}`}
    >
      <div className="inner-section mx-auto">

        {/* Section Heading */}
        <div className="mb-8">
          <FadeUp>
            <Eyebrow className="mb-5">
              {eyebrow}
            </Eyebrow>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="max-w-3xl text-3xl font-medium leading-[1.15] tracking-tight text-[#172E50] md:text-4xl lg:text-[36px]">
              {heading}
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#536174] md:text-[14px]">
              {description}
            </p>
          </FadeUp>
        </div>

        {/* Expertise Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          {cards.map((card, index) => (
            <FadeUp
              key={card.number}
              delay={index * 0.1}
            >
              <div className="flex h-full min-h-45.5 flex-col border-t border-pink bg-white p-5 md:p-6">

                {/* Number */}
                <span className="text-[12px] font-semibold tracking-wide text-pink">
                  {card.number}
                </span>

                {/* Content */}
                <h3 className="mt-4! text-[20px]! font-semibold! tracking-tight! text-[#172E50]!">
                  {card.title}
                </h3>

                <p className="mt-2! text-[16px]! leading-[1.7]! text-[#536174]!">
                  {card.description}
                </p>

                {/* Link */}
                <div className="mt-4! pt-5">
                  <Link
                    href={card.link}
                    className="group inline-flex items-center gap-1 text-[13px] font-semibold text-[#087F91] underline underline-offset-4 transition-colors hover:text-[#172E50]"
                  >
                    {card.linkText}

                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>

              </div>
            </FadeUp>
          ))}

        </div>

        {/* Featured Expertise */}
        {featured && (
          <FadeUp delay={0.15}>
            <div className="mt-3 border-l-[3px] border-[#13B9C5] bg-[#DFEEF1] p-5 md:p-7">

              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto]">

                {/* Featured Content */}
                <div>
                  <Eyebrow className="mb-2">
                    {featured.eyebrow}
                  </Eyebrow>

                  <h3 className="text-[17px]! font-semibold! tracking-tight! text-[#172E50]!">
                    {featured.title}
                  </h3>

                  <p className="mt-2 text-[13px]! leading-[1.8]! text-[#536174]!">
                    {featured.description}
                  </p>
                </div>

                {/* Featured Links */}
                <div className="flex flex-col items-start gap-3 lg:min-w-55">
                  {featured.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-[13px] font-semibold text-[#087F91] underline underline-offset-4 transition-colors hover:text-[#172E50]"
                    >
                      {link.text}

                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  ))}
                </div>

              </div>
            </div>
          </FadeUp>
        )}

      </div>
    </section>
  );
}
