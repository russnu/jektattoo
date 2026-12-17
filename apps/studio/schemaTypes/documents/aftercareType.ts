import {defineArrayMember, defineField, defineType} from 'sanity'

export const aftercareType = defineType({
  name: 'aftercare',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'instructions',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'instructions'},
  },
})
