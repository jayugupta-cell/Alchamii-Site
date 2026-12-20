import HeroSection from "./HeroSection";
import BorderCardSection from "./BorderCardSection";
import FAQSection from "./FAQSection";

import type {
  HeroSectionData,
  BorderCardSectionData,
  StepsCardSectionData,
  HeadingDescriptionData,
  FAQSectionData,
  ctaSectionData,
  OnlyHeadingAndDescription,
  bulletPointCardSectionData
} from "@/types/servicePage";
import StepsCardSection from "./StepsCardSection";
import HeadingDescriptionSection from "./HeadingDescriptionSection";
import CTASection from "./CTASection";
import OnlyHeaderAndDescription from "./OnlyHeaderAndDescription";
import BulletPointCardSection from "./BulletPointCardSection";

type Props = {
  sections: (
    | HeroSectionData
    | BorderCardSectionData
    | StepsCardSectionData
    | HeadingDescriptionData
    | FAQSectionData
    | ctaSectionData
    | OnlyHeadingAndDescription
    | bulletPointCardSectionData
  )[];
};

export default function SectionRenderer({ sections }: Props) {
  return (
    <>
      {sections.map((section) => {
        switch (section._type) {
          case "heroSection":
            return (
              <HeroSection
                key={section._key}
                {...section}
              />
            );

          case "borderCardSection":
            return (
              <BorderCardSection
                key={section._key}
                {...section}
              />
            );
          case "stepsCardSection":
              return (
                <StepsCardSection
                  key={section._key}
                  {...section}
                  stepscard={section.stepscard?.map((card) => ({
                    ...card,
                    description: card.description ?? "",
                  }))}
                />
              );
            case "headingDescriptionSection" :
              return (
                <HeadingDescriptionSection
                key={section._key}
                {...section}/>
              );
            case "faqSection" : 
            return (
              <FAQSection key={section._key} {...section}/>
            );

            case "onlyHeadingAndDescription" : 
            return (
              <OnlyHeaderAndDescription key={section._key} {...section}/>
            );
            case "ctaSection" : 
            return (
              <CTASection key={section._key} {...section}/>
            );
            case "bulletPointCardSection" :
              return (
                <BulletPointCardSection key={section._key} {...section}/>
              )
          default:
            return null;
        }
      })}
    </>
  );
}