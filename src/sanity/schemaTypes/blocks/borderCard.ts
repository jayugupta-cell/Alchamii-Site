import { defineType, defineField } from "sanity";

export const borderCard = defineType({
  name: "bordercard",
  title: "border card",
  type: "object",

  fields: [
    defineField({
      name: "cardTag",
      title: "card Tag",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heading",
      title: "card Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "card description",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
    title: "heading",
    subtitle: "cardTag",
    description: "description",
    },
  },
});

export const borderCardSection = defineType({
  name: "borderCardSection",
  title: "border Card Section",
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
      title: "Section Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Section Description",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "borderCards",
      title: "Border Cards",
      type: "array",
      of: [{ type: "bordercard" }],
      validation: (Rule) => Rule.required().min(2).max(10),
    }),
    defineField({
      name: "showColorStrip",
      title: "Show Color Strip",
      type: "boolean",
      initialValue: false,
    }),

    // Color Strip Content
    defineField({
      name: "colorStripSection",
      title: "Color Strip Section",
      type: "object",

      hidden: ({ parent }) => !parent?.showColorStrip,

      fields: [
        defineField({
          name: "heading",
          title: "Color Strip Heading",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),

        defineField({
          name: "description",
          title: "Color Strip Description",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    
  ],

  preview: {
    select: {
      title: "heading",
    },
  },
});
