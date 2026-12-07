import { defineType, defineField } from "sanity";

export const blogpage = defineType({
  name: "blogPage",
  title: "Blog Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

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
    

    defineField({
      name: "category",
      title: "Blog Category",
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

    defineField({
      name: 'sections',
      title: "Page Sections",
      type: "array",
      readOnly: false,
      of: [
        { type: 'blogHeroSection'},
        { type: "blogArticle"}
      ]
    })
    
  ],
});
