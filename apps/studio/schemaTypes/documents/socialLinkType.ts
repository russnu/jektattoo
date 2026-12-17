import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

export const socialLinkType = defineType({
  name: 'socialLink',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'platform',
      type: 'string',
      options: {
        list: [
          {title: 'Instagram', value: 'instagram'},
          {title: 'Facebook', value: 'facebook'},
          {title: 'TikTok', value: 'tiktok'},
          {title: 'Other', value: 'other'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'label',
      type: 'string',
      description: 'Platform name, e.g. YouTube',
      hidden: ({parent}) => parent?.platform !== 'other',
      validation: (rule) =>
        rule.custom((value, context) =>
          (context.parent as {platform?: string})?.platform === 'other' && !value
            ? 'Required for "Other"'
            : true,
        ),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['https']}),
    }),
  ],
  preview: {select: {title: 'platform', subtitle: 'url'}},
})
