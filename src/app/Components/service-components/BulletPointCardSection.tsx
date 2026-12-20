
import type { bulletPointCardSectionData } from "@/types/servicePage";
import Eyebrow from "../ui/Eyebrow";

type BulletPointCardSectionProps = bulletPointCardSectionData;

function BulletPointCardSection({
  eyebrow,
  heading,
  descriptions,
  backgroundColor,
  bulletPointCard,
  
}: BulletPointCardSectionProps) {
  return (
    <section
      className="px-6 py-12 md:px-12 md:py-16 lg:px-30 lg:py-20"
      style={{
        backgroundColor: backgroundColor || "#FFFFFF",
      }}
    >
      <div className="inner-container">
        {/* Section Heading */}
        <div className="content-container">
          {eyebrow && (
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          )}

          <h2>{heading}</h2>

          {descriptions?.length > 0 && (
            <div className="mt-6 space-y-5">
              {descriptions.map((item) => (
                <p
                  key={item._key}
                  className="text-base! leading-8! text-gray-600!"
                >
                  {item.text}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Bullet Point Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bulletPointCard?.map((card) => (
            <div
              key={card._key}
              className="rounded-2xl border border-[#D6DDE5] bg-white p-6 md:p-8"
            >
              <h3 className="mb-5 text-xl font-semibold text-[#172E50]">
                {card.cardHeading}
              </h3>

              <ul className="space-y-4">
                {card.cardBullets?.map((bullet, index) => (
                  <li
                    key={`${card._key}-${index}`}
                    className="flex items-start gap-3 text-base leading-7 text-[#536174]"
                  >
                    <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[#496FB0]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BulletPointCardSection;