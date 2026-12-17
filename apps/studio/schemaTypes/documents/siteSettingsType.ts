import {defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'siteName',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logo',
      type: 'image',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'location',
      type: 'object',
      fields: [
        defineField({name: 'city', type: 'string', validation: (rule) => rule.required()}),
        defineField({
          name: 'address',
          type: 'text',
          rows: 2,
          description: 'Full studio address. Leave empty to show the city only.',
        }),
        defineField({
          name: 'mapUrl',
          title: 'Map URL',
          type: 'url',
          description: 'Google Maps link to the studio',
        }),
      ],
    }),
    defineField({name: 'footerText', type: 'text', rows: 3}),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})
