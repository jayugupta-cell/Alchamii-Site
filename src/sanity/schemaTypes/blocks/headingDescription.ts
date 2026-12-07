import { defineType, defineField } from "sanity";

export const headingDescriptionSection = defineType({
  name: "headingDescriptionSection",
  title: "Heading Description Section",
  type: "object",

  fields: [
     defineField({
      name: "backgroundColor",
      title: "Section Background Color",
      type: "string",
      options: {
        list: [
          { title: "White", value: "#FFFFFF" },
          { title: "mist", value: "#EDF1F6" },
        ],
        layout: "dropdown",
      },
      initialValue: "#FFFFFF",
    }),
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "linktext",
      title: "Link Text",
      type: "string",
    }),
    defineField({
      name: "linkurl",
      title: "Link Url",
      type: "string",
    }),

    defineField({
      name: "descriptions",
      title: "Descriptions",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "text",
              title: "Description",
              type: "text",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "text",
            },
          },
        },
      ],
    }),

    defineField({
        name: "showSideBox",
        title: "show Side Box",
        type: "boolean",
        initialValue: false,
    }),

    defineField({
  name: "sidebox",
  title: "Side Box",
  type: "object",
  hidden: ({ parent }) => !parent?.showSideBox,

  fields: [
    defineField({
      name: "heading",
      title: "Side Box Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "points",
      title: "Bullet Points",
      type: "array",
      of: [
        {
          type: "string",
        },
      ],
      validation: (Rule) => Rule.min(1),
    }),
  ],
}),
    
  ],
  preview: {
    select: {
        title: "heading",
        subtitle: "description"
    }
  },
});
