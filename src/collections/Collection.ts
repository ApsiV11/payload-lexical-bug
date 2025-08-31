import type { CollectionConfig } from 'payload'

export const Collection: CollectionConfig = {
  slug: 'collection',
  fields: [
    {
      name: 'richTextField',
      type: 'richText',
      required: true,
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
