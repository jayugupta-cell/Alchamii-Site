import { defineType, defineField } from "sanity";

export const faqSection = defineType({
  name: "faqSection",
  title: " FAQ Section",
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
        name: "description",
        title: "Description",
        type: "string",
        validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "faqs",
      title: "Frequently Asked Questions",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              validation: (Rule) => Rule.required(),
            }),
          ],

          preview: {
            select: {
              title: "question",
            },
          },
        },
      ],
    }),
  ],
   preview: {
    select: {
      title: "heading",
      subtitle: "eyebrow",
    },
  },
});
