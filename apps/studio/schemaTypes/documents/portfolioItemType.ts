import {defineArrayMember, defineField, defineType} from 'sanity'

export const portfolioItemType = defineType({
  name: 'portfolioItem',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'images',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', type: 'string', title: 'Alternative Text'})],
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'style',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'tattooStyle'}]})],
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: 'placement',
      type: 'string',
      options: {list: ['Arm', 'Forearm', 'Leg', 'Back', 'Chest', 'Hand', 'Neck', 'Other']},
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({name: 'date', type: 'date'}),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'style.name', media: 'images.0'},
  },
})
