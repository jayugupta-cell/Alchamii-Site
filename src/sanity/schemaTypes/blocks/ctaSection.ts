import { defineType, defineField } from "sanity";

export const ctaSection = defineType({
    name: "ctaSection",
    title: "CTA Section",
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
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "buttonText",
            title: "Button Text",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "buttonLink",
            title: "Button Link",
            type:  "string",
            validation: (Rule) => Rule.required(),
        })
    ]
})