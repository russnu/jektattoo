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
      name: 'headline',
      type: 'string',
      description:
        'The large text that opens the home page. It splits into two lines and resizes to fit.',
      validation: (rule) => rule.max(40).warning('Shorter headlines are set larger.'),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      description: 'One sentence about the studio. Shown on the home page and in search results.',
      validation: (rule) => rule.max(160).warning('Search results may cut off longer text.'),
    }),
    defineField({
      name: 'logo',
      type: 'image',
      description:
        'Symbol shown beside the studio name. Use a light logo on a transparent background, cropped close. Leave empty to show the moon.',
      options: {accept: 'image/svg+xml,image/png,image/webp'},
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
