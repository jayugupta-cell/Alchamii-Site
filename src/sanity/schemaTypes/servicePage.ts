
import { defineType, defineField } from "sanity";

export const servicePage = defineType({
  name: "servicePage",
  title: "Service Page",
  type: "document",

  fields: [
    // Page title
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    // URL slug
    defineField({
      name: "slug",
      title: "Page Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    // Main category
    defineField({
      name: "category",
      title: "Service Category",
      type: "string",
      options: {
        list: [
          { title: "Audit & Assurance", value: "audit" },
          { title: "Accounting & Bookkeeping", value: "accounting" },
          { title: "Tax Services", value: "tax" },
          { title: "Business & Financial Advisory", value: "advisory" },
          { title: "Free Zone Services", value: "free-zone" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),

    // Tax subcategory
    defineField({
      name: "subcategory",
      title: "Tax Subcategory",
      type: "string",
      options: {
        list: [
          { title: "Corporate Tax", value: "corporate-tax" },
          { title: "VAT Services", value: "vat" },
          { title: "Transfer Pricing", value: "transfer-pricing" },
          { title: "Other Tax Services", value: "other-tax" },
        ],
        layout: "dropdown",
      },
      hidden: ({ document }) => document?.category !== "tax",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (context.document?.category === "tax" && !value) {
            return "Please select a tax subcategory.";
          }
          return true;
        }),
    }),

    // Individual service name
    defineField({
      name: "serviceName",
      title: "Individual Service Name",
      type: "string",
      description: "Example: Corporate Tax Registration",
      validation: (Rule) => Rule.required(),
    }),

    // Page sections
    defineField({
      name: "sections",
      title: "Page Sections",
      type: "array",
      of: [
        { type: "heroSection" },
        { type: "borderCardSection" },
        { type: "stepsCardSection"},
        { type: "headingDescriptionSection"},
        { type: "faqSection" },
        { type: "ctaSection" },
         {type : 'onlyHeadingAndDescription' },
         {type : "bulletPointCardSection"}
      ],
    }),
  ],
});
