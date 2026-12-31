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
      name: "featureImage",
      title: "Feature Image",
      type: "image",
      options: {
        hotspot: true,
      },

      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
        }),
      ],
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
          { title: "Case Study", value: "case study"}
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
  name: "publishedAt",
  title: "Published Date",
  type: "datetime",
  validation: (Rule) => Rule.required(),
}),

defineField({
  name: "author",
  title: "Author",
  type: "string",
  initialValue: "Alchamii Team",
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
