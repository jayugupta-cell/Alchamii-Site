import { defineType, defineField } from "sanity";

export const bulletPointCard = defineType({
  name: "bulletPointsCard",
  title: "Bullet Points Card",
  type: "object",

  fields: [
    defineField({
      name: "cardHeading",
      title: "Card Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "cardBullets",
      title: "Bullet Points",
      type: "array",
      of: [
        {
          type: "string",
        },
      ],
      validation: (Rule) => Rule.min(1).max(8),
    }),
  ],
  preview: {
    select: {
      title: "heading",
      subtitle: "description",
    },
  },
});

export const bulletPointsCardSection = defineType({
  name: "bulletPointCardSection",
  title: "Bullet Points Card Section",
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
        name: "bulletPointCard",
        title: "Bullet Cards",
        type: "array",
        of: [{type : "bulletPointsCard"}],
        validation: (Rule) => Rule.required().min(2).max(10),
    })
  ],
  preview: {
    select: {
        title: "heading"
    },
  },
});
