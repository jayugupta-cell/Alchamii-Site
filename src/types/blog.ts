import { PortableTextBlock } from "sanity";

export type blog = {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  category: blogCategory;
  blogName: string;
  sections: BlogSectionData[];
};


export type blogCategory =
  | "audit"
  | "accounting"
  | "tax"
  | "advisory"
  | "free-zone";


export type BlogHeroSectionData = {
  _key: string;
  _type: "blogHeroSection";
  backgroundColor: string;
  eyebrow?: string;
  heading?: string;
  descriptions?: PortableTextBlock[];
  buttonLink?: string;
  buttonText?: string;

  image?: {
    asset: {
      _ref: string;
    };
    alt?: string;
  };
};


export type BlogPortableTextBlock = {
  _key: string;
  _type: "block";
  style?: string;
  children: Array<{
    _key: string;
    _type: "span";
    text: string;
    marks: string[];
  }>;
  markDefs: Array<{
    _key: string;
    _type: string;
    [key: string]: unknown;
  }>;
};

export type BlogArticleSectionData = {
  _key: string;
  _type: "blogArticle";
  body: BlogPortableTextBlock[];
};

export type BlogSectionData =
  | BlogHeroSectionData
  | BlogArticleSectionData;