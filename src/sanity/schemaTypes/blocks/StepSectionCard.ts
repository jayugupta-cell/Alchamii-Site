import { defineType, defineField } from "sanity";


export const stepscard = defineType({
    name: "stepscard",
    title: "steps card",
    type: "object",
    

    fields: [
        defineField({
            name: "cardnumber",
            title: "card number",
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
            description: "description"
        },
    },
});


export const StepsCardSection = defineType({
   name: "stepsCardSection",
   title: "steps card section",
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
        initialValue: "#FFFFFF"
    }),
    defineField({
        name: "eyebrow",
        title: "Eyebrow",
        type: "string",
        validation: (Rule) => Rule.required()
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
        name: "stepscard",
        title: "Steps Card",
        type: "array",
        of: [{type: "stepscard"}],
        validation: (Rule) => Rule.required(),
    })

   ],

})