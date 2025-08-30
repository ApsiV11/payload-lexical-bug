import type { CollectionConfig } from 'payload'

export const Collection: CollectionConfig = {
  slug: 'collection',
  fields: [
    {
      name: 'localizedRichTextField',
      type: 'richText',
      required: true,
      localized: true,
    },
    {
      name: 'otherField',
      type: 'checkbox',
    },
  ],
  versions: {
    drafts: {
      autosave: {
        interval: 200,
      },
    },
  },
}
