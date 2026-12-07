
import Eyebrow from "./ui/Eyebrow";
import FadeUp from "./animations/FadeUp";

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

type ProcessSectionProps = {
  eyebrow: string;
  heading: string;
  description: string;
  steps: ProcessStep[];
  className?: string;
};

export default function ProcessSection({
  eyebrow,
  heading,
  description,
  steps,
  className = "",
}: ProcessSectionProps) {
  return (
    <section
      className={`bg-[#0B3045] px-6 py-16 md:px-12 md:py-20 lg:px-30 lg:py-24 ${className}`}
    >
      <div className="inner-section mx-auto">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <div className="max-w-lg">

            <FadeUp>
              <Eyebrow className="mb-6 text-white">
                {eyebrow}
              </Eyebrow>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2 className="text-4xl! font-medium! leading-[1.15]! tracking-tight! text-white! md:text-5xl! lg:text-[38px]!">
                {heading}
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="mt-8! max-w-md! text-sm! leading-[1.9]! text-white/75! md:text-[14px]!">
                {description}
              </p>
            </FadeUp>

          </div>

          {/* Right Process Steps */}
          <div className="w-full">

            {steps.map((step, index) => (
              <FadeUp
                key={step.number}
                delay={index * 0.12}
              >
                <div className="grid grid-cols-[34px_1fr] gap-4 border-t border-white/25 py-5 md:grid-cols-[38px_1fr] md:gap-4 md:py-6">

                  {/* Number */}
                  <span className="pt-0.5 text-[13px] font-semibold text-pink">
                    {step.number}
                  </span>

                  {/* Step Content */}
                  <div>
                    <h3 className="text-[16px]! font-semibold! tracking-tight! text-white!">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-[13px]! leading-[1.8]! text-white/75!">
                      {step.description}
                    </p>
                  </div>

                </div>
              </FadeUp>
            ))}

            {/* Bottom Border */}
            <div className="border-t border-white/25" />

          </div>

        </div>
      </div>
    </section>
  );
}
