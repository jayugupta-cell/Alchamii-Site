
import type { StepsCardSectionData } from "@/types/servicePage";
import Eyebrow from "../ui/Eyebrow";

type StepsCardSectionProps = Omit<
  StepsCardSectionData,
  "stepscard"
> & {
  stepscard?: Array<{
    _key?: string;
    cardnumber: string;
    heading: string;
    description: string;
  }>;
};

function StepsCardSection({
  eyebrow,
  heading,
  description,
  backgroundColor,
  stepscard,
}: StepsCardSectionProps) {
  const cardCount = stepscard?.length || 0;

  return (
    <section
      className="px-6 py-8 md:px-12 md:py-12 lg:px-30 lg:py-16"
      style={{
        backgroundColor: backgroundColor || "#FFFFFF",
      }}
    >
      <div className="inner-container">
        {/* Section Heading */}
        <div className="content-container">
          {eyebrow && (
            <Eyebrow className="mb-6">
              {eyebrow}
            </Eyebrow>
          )}

          <h2>{heading}</h2>

          {description && (
            <p className="mt-4">{description}</p>
          )}
        </div>

        {/* Steps Cards */}
        <div
          className={`mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 ${
            cardCount === 3
              ? "lg:grid-cols-3"
              : cardCount >= 4
                ? "lg:grid-cols-2 xl:grid-cols-4"
                : "lg:grid-cols-2"
          }`}
        >
          {stepscard?.map((card, index) => (
            <div
              key={card._key || index}
              className="relative flex h-full flex-col bg-[#123B68] p-6 md:p-8"
            >
              {/* Step Number */}
              <span className="text-xl! font-semibold! text-pink">
                {card.cardnumber}
              </span>

              {/* Card Heading */}
              <h3 className="mt-8! text-2xl! font-semibold! text-white!">
                {card.heading}
              </h3>

              {/* Card Description */}
              <p className="mt-5 text-[16px]! leading-7 text-[#E1EAF3]!">
                {card.description}
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StepsCardSection;
