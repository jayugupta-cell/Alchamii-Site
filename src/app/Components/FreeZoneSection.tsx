
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { freeZoneData } from "../../data/freeZoneData";
import Eyebrow from "./ui/Eyebrow";
import AboutCTA from "./ui/AboutCTA";

export default function FreeZoneSection() {
  return (
    <section className="bg-[#071F38] px-6 md:px-12 lg:px-30 py-12 md:py-16 lg:py-24">

      <div className="inner-section mx-auto">

        {/* Section Header */}
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <div className="mb-7 flex items-center gap-2">
             <Eyebrow >
                UAE Free Zones
             </Eyebrow>

              
            </div>

            <h2 className="max-w-2xl! text-4xl! font-medium! leading-[1.12]! tracking-tight text-white! md:text-5xl! lg:text-[56px]!">
              Audit and accounting support across leading authorities.
            </h2>
          </div>

          {/* Right Content */}
          <div className="max-w-sm lg:ml-auto lg:mb-2">
            <p className="text-white/75!">
              Experienced support for financial statements and audit
              requirements across major UAE free zones.
            </p>

           <AboutCTA
           className = "text-white!"
           text="View Free Zones Services"
           href="/#"
           />
          </div>

        </div>

        {/* Free Zone Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">

          {freeZoneData.map((zone) => (
            <Link
              key={zone.id}
              href={zone.link}
              className="group relative isolate flex h-85 overflow-hidden bg-[#102B45] md:h-92.5"
            >

              {/* Background Image */}
              <Image
                src={zone.image}
                alt={zone.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 z-0 bg-linear-to-t from-[#06192B] via-[#06192B]/50 to-transparent" />

              {/* Card Content */}
              <div className="relative z-10 mt-auto w-full p-5">

                <p className="text-[12px]! font-semibold! text-white/65!">
                  {zone.location}
                </p>

                <h3 className="mt-3! max-w-55! text-base! font-semibold! leading-tight text-white! md:text-lg!">
                  {zone.name}
                </h3>

                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-pink">
                  Explore

                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}
