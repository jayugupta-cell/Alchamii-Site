
import { type SchemaTypeDefinition } from "sanity";

import { servicePage } from "./servicePage";
import { blogpage} from "./blogpage"
import { heroSection, heroInfoCard } from "./blocks/heroSection";
import { borderCard, borderCardSection } from "./blocks/borderCard";
import { stepscard, StepsCardSection } from "./blocks/StepSectionCard";
import { headingDescriptionSection } from "./blocks/headingDescription";
import { faqSection } from "./blocks/faqsection";
import { ctaSection } from "./blocks/ctaSection";
import { blogHeroSection } from "./blocks/blog/blogHeroSection";
import { blogArticle } from "./blocks/blog/blogArticle";
import { onlyHeadingAndDescription } from "./blocks/onlyHeadingAndDescription";
import { bulletPointCard, bulletPointsCardSection } from "./blocks/bulletPointCardSection";


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    servicePage,
    heroSection,
    heroInfoCard,
    borderCard,
    borderCardSection,
    stepscard,
    StepsCardSection,
    headingDescriptionSection,
    faqSection,
    ctaSection,
    blogpage,
    blogHeroSection,
    blogArticle,
    onlyHeadingAndDescription,
    bulletPointCard,
    bulletPointsCardSection

  ],
};
