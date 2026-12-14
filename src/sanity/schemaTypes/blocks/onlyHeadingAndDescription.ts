import { defineType, defineField } from "sanity";

export const onlyHeadingAndDescription = defineType({
  name: "onlyHeadingAndDescription",
  title: "Only Heading And Description",
  type: "object",

  fields: [
    defineField({
      name: "backgroundColor",
      title: "section Background Color",
      type: "string",
      options: {
        list: [
          { title: "white", value: "#FFFFFF" },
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
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Underline", value: "underline" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                  },
                ],
              },
            ],
          },
        },
      ],
    }),
    defineField({
      name: "showImage",
      title: "Add Image",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "image",
      title: "Section Image",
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
      hidden: ({ parent }) => !parent?.showImage,
    }),
  ],
});
