import {defineField, defineType} from 'sanity'

export const serviceType = defineType({
  name: 'service',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'startingPrice',
      type: 'number',
      validation: (rule) => rule.min(0),
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'description'},
  },
})
