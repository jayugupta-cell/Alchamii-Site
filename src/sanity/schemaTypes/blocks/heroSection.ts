
import { defineType, defineField } from "sanity";

export const heroInfoCard = defineType({
  name: "heroInfoCard",
  title: "Hero Information Card",
  type: "object",

  fields: [
    defineField({
      name: "heading",
      title: "Small Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Short Description",
      type: "string",
      validation: (Rule) => Rule.required().max(150),
    }),

    defineField({
      name: "logo",
      title: "Logo",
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
      validation: (Rule) => Rule.required(),
    }),
  ],

  preview: {
    select: {
      title: "heading",
      subtitle: "description",
      media: "logo",
    },
  },
});

export const heroSection = defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "object",

  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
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
      type: "text",
      rows: 4,
    }),

    defineField({
      name: "image",
      title: "Hero Image",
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
      name: "infoCards",
      title: "Information Cards",
      description: "Add between 1 and 5 cards below the hero image.",
      type: "array",
      of: [{ type: "heroInfoCard" }],
      validation: (Rule) => Rule.required().min(1).max(5),
    }),

    defineField({
      name: "buttonText",
      title: "Button Text",
      type: "string",
    }),

    defineField({
      name: "buttonLink",
      title: "Button Link",
      type: "string",
    }),
  ],

  preview: {
    select: {
      title: "heading",
      subtitle: "eyebrow",
      media: "image",
    },
  },
});
