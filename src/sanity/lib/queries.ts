export const servicePageQuery = `*[
  _type == "servicePage" &&
  slug.current == $slug &&
  !(_id in path("drafts.**"))
][0] {
  _id,
  title,
  slug,
  category,
  subcategory,
  serviceName,

  sections[] {
    _key,
    _type,
    eyebrow,
    heading,
    description,
    backgroundColor,
    buttonText,
    buttonLink,

    image {
      asset,
      alt
    },

    infoCards[] {
      _key,
      heading,
      description,
      logo {
        asset,
        alt
      }
    },

    borderCards[] {
      _key,
      cardTag,
      heading,
      description
    },

    showColorStrip,
    colorStripSection {
      heading,
      description
    },

    stepscard[] {
      _key,
      heading,
      description,
      cardnumber
    },

    // Heading Description Section
    _type == "headingDescriptionSection" => {
      descriptions[] {
        _key,
        text
      },
      linktext,
      linkurl,
      showSideBox,
      sidebox {
        heading,
        points
      }
    },

    // FAQ Section
    _type == "faqSection" => {
      faqs[] {
        _key,
        question,
        answer
      }
    },

    _type == "onlyHeadingAndDescription" => {
  backgroundColor,
  eyebrow,
  heading,
  description,
  showImage,
  image {
    asset,
    alt
  }
},
    // CTA Section

    _type == "ctaSection" => {
      backgroundColor,
      eyebrow,
      heading,
      description,
      buttonText,
      buttonLink
    },
     _type == "bulletPointCardSection" => {
      backgroundColor,
      eyebrow,
      heading,
      descriptions[] {
        _key,
        text
      },
      bulletPointCard[] {
        _key,
        cardHeading,
        cardBullets
      }
    },
  }
}`;

export const blogPageQuery = `*[
  _type == "blogPage" &&
  slug.current == $slug &&
  !(_id in path("drafts.**"))
][0] {
  _id,
  title,
  slug,
  category,

  sections[] {
    _key,
    _type,

    _type == "blogHeroSection" => {
      eyebrow,
      heading,
      backgroundColor,
      descriptions,
      buttonLink,
      buttonText,
      image {
        asset,
        alt,
      }
    },

    _type == "blogArticle" => {
      body[] {
        ...,
        _type == "image" => {
          ...,
          asset->
        }
      }
    }
  }
}`;


export const allBlogsQuery = `*[
  _type == "blogPage" &&
  !(_id in path("drafts.**"))
] | order(publishedAt desc) {
  _id,
  title,
  slug,
  category,
  publishedAt,
  author,

  featureImage {
    asset-> {
      url
    },
    alt
  }
}`;