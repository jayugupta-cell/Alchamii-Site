
import type { BorderCardSectionData } from "@/types/servicePage";
import Eyebrow from "../ui/Eyebrow";

type BorderCardSectionProps = BorderCardSectionData & {
  borderCards?: Array<{
    _key?: string;
    cardTag?: string;
    heading: string;
    description: string;
  }>;

  showColorStrip?: boolean;

  colorStripSection?: {
    heading?: string;
    description?: string;
  };
};

export default function BorderCardSection({
  eyebrow,
  heading,
  description,
  borderCards,
  backgroundColor,
  showColorStrip,
  colorStripSection,
}: BorderCardSectionProps) {
  console.log(showColorStrip)
  return (
    <section
      className="px-6 py-8 md:px-12 md:py-12 lg:px-30 lg:py-16"
      style={{
        backgroundColor: backgroundColor || "#FFFFFF",
      }}
    >
      <div className="inner-container">
        <div className="content-container">
          {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}

          <h2>{heading}</h2>

          {description && <p className="mt-4">{description}</p>}
        </div>

        {/* Border Cards */}
        <div
          className={`mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 ${
            borderCards?.length === 3
              ? "lg:grid-cols-3"
              : "lg:grid-cols-2"
          }`}
        >
          {borderCards?.map((card, index) => (
            <div
              key={card._key || index}
              className="relative border border-[#D6DDE5] p-6"
            >
              <div className="absolute inset-x-0 top-0 h-0.75 bg-pink" />

              <span className="text-sm! font-medium! text-pink!">
                {card.cardTag}
              </span>

              <h3 className="mt-3! text-xl! font-semibold! text-[#172E50]!">
                {card.heading}
              </h3>

              <p className="mt-3 text-[#536174]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Color Strip Section */}
        {showColorStrip && colorStripSection && (
          <div className="mt-8 border-l-2 border-pink bg-[#EDF1F6] px-7 py-6">
            {colorStripSection.heading && (
              <h3 className="text-xl! font-medium! text-[#172E50]!">
                {colorStripSection.heading}
              </h3>
            )}

            {colorStripSection.description && (
              <p className="mt-4! leading-7! text-[#536174]!">
                {colorStripSection.description}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
