
import Eyebrow from "./ui/Eyebrow";
import AboutCTA from "./ui/AboutCTA";

type SplitContentSectionProps = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  ctaText?: string;
  ctaHref?: string;
  className?: string;
};

export default function SplitContentSection({
  eyebrow,
  heading,
  paragraphs,
  ctaText,
  ctaHref,
  className = "",
}: SplitContentSectionProps) {
  return (
    <section
      className={`bg-white px-6 md:px-12 lg:px-30 py-12 md:py-16 lg:py-24 ${className}`}
    >
      <div className="inner-section mx-auto">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <div className="">
            <Eyebrow className="mb-7">
              {eyebrow}
            </Eyebrow>

            <h2 className="">
              {heading}
            </h2>
          </div>

          {/* Right Content */}
          <div className="">

            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={` ${
                  index === 0
                    ? "text-[#172E50]"
                    : "mt-5 text-[#536174]"
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* Optional CTA */}
            {ctaText && ctaHref && (
              <AboutCTA
                text={ctaText}
                href={ctaHref}
                className="mt-6"
              />
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
