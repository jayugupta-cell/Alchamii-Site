
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { serviceSectionData } from "@/data/serviceSectionData";
import AboutCTA from "./ui/AboutCTA";
import Eyebrow from "./ui/Eyebrow";
import FadeUp from "./animations/FadeUp";

type ServiceCardProps = {
  number: string;
  category: string;
  name: string;
  description: string;
  link: string;
};

function ServiceCard({
  number,
  category,
  name,
  description,
  link,
}: ServiceCardProps) {
  return (
    <Link
      href={link}
      className="group relative flex min-h-44.5 flex-col border-r border-b border-[#D6DDE5] bg-white p-5 transition-colors duration-300 hover:bg-[#EDF1F6] md:p-6"
    >
      {/* Number and Category */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[12px] font-semibold tracking-wide text-pink">
          {number}
        </span>

        <span className="text-[10px] font-bold tracking-[0.08em] text-[#788597]">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="mt-9 pr-2">
        <h3 className="text-[18px]! font-semibold! tracking-tight! text-[#172E50]!">
          {name}
        </h3>

        <p className="mt-2! text-[14px]! leading-[1.7]! text-[#536174]!">
          {description}
        </p>
      </div>

      {/* Arrow */}
      <div className="mt-auto flex justify-end pt-4">
        <ArrowUpRight
          size={15}
          strokeWidth={1.8}
          className="text-pink transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </Link>
  );
}

export default function ServiceSection() {
  return (
    <section className="bg-mist px-6 md:px-12 lg:px-30 py-12 md:py-16 lg:py-24">
      <div className="inner-section mx-auto">

        {/* Section Heading */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 md:grid-cols-2 md:gap-12">

          <div>
            <FadeUp>
              <Eyebrow className="mb-5">
                Comprehensive services
              </Eyebrow>
            </FadeUp>
            <FadeUp delay={0.5}>
            <h2 className="max-w-xl text-3xl font-medium leading-[1.15] tracking-tight text-[#172E50] md:text-4xl lg:text-[42px]">
              Specialist expertise for every financial stage.
            </h2>
            </FadeUp>
          </div>

          <div className="max-w-sm md:ml-auto">
            <FadeUp delay={0.15}>
            <p>
              From day-to-day finance to statutory assurance and complex
              tax matters, our teams provide one connected source of support.
            </p>
            </FadeUp>
            <FadeUp delay={0.25}>
            <AboutCTA
            text="Talk With Experts"
            href="/#">
            </AboutCTA>
            </FadeUp>
          </div>
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 border-t border-l border-[#D6DDE5] sm:grid-cols-2 lg:grid-cols-4">
          {serviceSectionData.map((service) => (
            <ServiceCard
              key={service.number}
              number={service.number}
              category={service.category}
              name={service.name}
              description={service.description}
              link={service.link}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
