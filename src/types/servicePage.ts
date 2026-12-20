import { PortableTextBlock } from "sanity";

export type HeroSectionData = {
  _key?: string;
  _type: "heroSection";
  eyebrow?: string;
  heading: string;
  description?: string;

  image?: {
    asset: {
      _ref: string;
    };
    alt?: string;
  };

  infoCards: {
    _key?: string;
    heading: string;
    description: string;
    logo: {
      asset: {
        _ref: string;
      };
      alt?: string;
    };
  }[];

  buttonText?: string;
  buttonLink?: string;
};


export type BorderCardSectionData = {
   _key?: string;
  _type: "borderCardSection";
  eyebrow?: string;
  heading: string;
  description?: string;
  backgroundColor?: string;
  
  borderCard: {
    _key?: string;
    cardTag: string;
    heading: string;
    description: string;

  }[];
   showColorStrip?: boolean;

  // Color Strip Content
  colorStripSection?: {
    heading?: string;
    description?: string;
  };

}


export type StepsCardSectionData = {
  _key: string;
  _type: "stepsCardSection";
  eyebrow?: string;
  heading: string;
  description: string;
  backgroundColor: string;


  stepscard?: {
    _key: string;
    cardnumber: string;
    heading: string;
    description?: string;
  }[];
}


export type HeadingDescriptionData = {
  _key: string;
  _type: "headingDescriptionSection";
  backgroundColor?: string;
  eyebrow: string;
  heading: string;
  linktext: string;
  linkurl: string;

  descriptions: {
    _key: string;
    text: string;
  }[];

  showSideBox?: boolean;

  sidebox?: {
    heading: string;
    points: string[];
  };
};


export type FAQSectionData = {
  _key: string;
  _type: "faqSection";
  eyebrow: string;
  heading: string;
  description: string;
  backgroundColor: string;

  faqs: {
    _key: string;
    question: string;
    answer: string;
  }[];
};

export type ctaSectionData = {
  _key: string;
  _type: "ctaSection";
  eyebrow: string;
  heading: string;
  description: string;
  buttonLink: string;
  buttonText: string;
};


export type OnlyHeadingAndDescription = {
  _key: string;
  _type: "onlyHeadingAndDescription";
  backgroundColor: string;
  eyebrow: string;
  heading: string;
  description: PortableTextBlock[];
  showImage?: boolean;
  image?: {
    asset: {
      _ref: string;
      _type: "reference";
    };
    alt?: string;
  };
};

export type bulletPointCardSectionData = {
  _key: string,
  _type: "bulletPointCardSection",
  backgroundColor: string,
  eyebrow: string,
  heading: string,
  descriptions: {
    _key: string;
    text: string;
  }[];
  bulletPointCard? : {
    _key: string,
    cardHeading: string,
    cardBullets: string[]   
  }[]
}

export type ServiceCategory =
  | "audit"
  | "accounting"
  | "tax"
  | "advisory"
  | "free-zone";

export type TaxSubcategory =
  | "corporate-tax"
  | "vat"
  | "transfer-pricing"
  | "other-tax";


export type ServiceSection =
  | HeroSectionData
  | BorderCardSectionData
  | StepsCardSectionData
  | HeadingDescriptionData
  | FAQSectionData
  | ctaSectionData
  | OnlyHeadingAndDescription
  | bulletPointCardSectionData;


export type ServicePage = {
  _id: string;
  title: string;

  slug: {
    current: string;
  };

  category: ServiceCategory;
  subcategory?: TaxSubcategory;
  serviceName: string;

  sections: ServiceSection[];
};
