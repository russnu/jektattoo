import {defineArrayMember, defineField, defineType} from 'sanity'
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
      name: 'heroPiece',
      title: 'Featured piece',
      type: 'reference',
      to: [{type: 'portfolioItem'}],
      options: {filter: 'defined(images[0].asset)'},
      description:
        'The tattoo beside the headline on the home page. Leave empty to show the newest piece. A transparent PNG in the piece is used first.',
    }),
    defineField({
      name: 'inquirePiece',
      title: 'Inquire page piece',
      type: 'reference',
      to: [{type: 'portfolioItem'}],
      options: {filter: 'defined(images[0].asset)'},
      description:
        'The tattoo beside the inquiry form on large screens. Leave empty to show the newest piece that is not the Featured piece. A transparent PNG in the piece is used first.',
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
      options: {accept: 'image/svg+xml,image/png,image/webp,image/jpeg'},
    }),
    defineField({
      name: 'favicon',
      type: 'image',
      description:
        'Small icon for browser tabs. Use a simple, square symbol. Leave empty to use the logo.',
      options: {hotspot: true, accept: 'image/png,image/webp,image/jpeg'},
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
    defineField({
      name: 'bookingPolicies',
      title: 'Deposits and policies',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
      description:
        'Deposit amount, what it secures, rescheduling and cancellation. Leave empty to hide this section on the Booking page.',
    }),
    defineField({name: 'footerText', type: 'text', rows: 3}),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})
