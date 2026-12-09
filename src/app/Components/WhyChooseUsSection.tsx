import Image from "next/image";

import Eyebrow from "../Components/ui/Eyebrow";
import Button from "../Components/ui/Button";
import FadeUp from "./animations/FadeUp";

export default function WhyChooseUsSection() {
  return (
    <section
      className="
      bg-[#071F38]
      px-6 md:px-12 lg:px-30 py-12 md:py-16 lg:py-24
    "
    >
      <div
        className="
        inner-section mx-auto
        grid grid-cols-1 items-center
        gap-14
        lg:grid-cols-2 lg:gap-20
      "
      >
        {/* Left Content */}
        <div className="max-w-xl">
          <Eyebrow className="mb-7 text-cyan-300">
            WHY Alchamii CHARTERED ACCOUNTANTS
          </Eyebrow>

          <FadeUp>
            <h3
              className="
            text-4xl font-medium
            leading-[1.12] tracking-tight
            text-white!
            sm:text-5xl!
            lg:text-6xl!
          "
            >
              Professional depth with direct, personal service.
            </h3>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p
              className="
            mt-8! max-w-lg!
            text-base! leading-relaxed!
            text-white/75!
            md:text-lg!
          "
            >
              Our auditors, accountants and tax advisers help businesses
              translate complex obligations into clear actions, reliable
              reporting and confident decisions.
            </p>
          </FadeUp>

          {/* Key Points */}
          <div className="mt-8 grid grid-cols-2">
            {[
              "Partner-led attention",
              "Multi-disciplinary team",
              "UAE-wide support",
              "Associate-office reach",
            ].map((point, index) => (
              <FadeUp key={point} delay={index * 0.12}>
                <div
                  className="
                  flex items-center gap-3
                  border-t border-white/20
                  px-1 py-4
                  text-sm text-white/90
                  md:text-base
                "
                >
                  <span className="h-1 w-1 shrink-0 rounded-full bg-pink" />
                  <span>{point}</span>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Button */}
          <div className="mt-8">
            <FadeUp delay={0.15}>
              <Button href="/about">Why clients choose our firm</Button>
            </FadeUp>
          </div>
        </div>

        {/* Right Image */}
        <div
          className="
  relative mx-auto
  w-full max-w-145
  lg:ml-auto
"
        >
          {/* Offset Border */}
          <div
            aria-hidden="true"
            className="
      absolute
      -right-3 -top-3
      h-full w-full
      border border-pink
    "
          />

          {/* Image with FadeUp */}
          <FadeUp
            delay={0.25}
            className="
      relative aspect-4/5
      w-full overflow-hidden
    "
          >
            <Image
              src="/images/whychooseus.jpg"
              alt="Professional business consultation"
              fill
              priority
              sizes="(max-width: 996px) 92vw, 48vw"
              className="object-cover"
            />
          </FadeUp>

          {/* Image Label */}
          <div
            className="
    absolute bottom-0 right-0 z-10
    bg-[#123B68]
    px-4 py-3
    text-[10px] font-semibold
    tracking-wide text-white
    md:text-xs
  "
          >
            AUDIT · ACCOUNTING · TAX · ADVISORY
          </div>
        </div>
      </div>
    </section>
  );
}
