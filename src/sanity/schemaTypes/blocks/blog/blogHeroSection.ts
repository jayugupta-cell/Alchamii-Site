import { defineType, defineField } from "sanity";

export const blogHeroSection = defineType({
  name: "blogHeroSection",
  title: "Blog Hero Section",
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
        name:'buttonLink',
        title: "Button Link",
        type: 'string',
        validation: (Rule) => Rule.required(),
    }),

    defineField({
        name: 'buttonText',
        title: 'Button Text',
        type: 'string',
        validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "descriptions",
      title: "Descriptions",
      type: "array",
      of: [
        {
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Underline", value: "underline" },
            ],
            annotations: [],
          },
        },
      ],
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
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "heading",
      subtitle: "description",
      media: "blogImage",
    },
  },
});
