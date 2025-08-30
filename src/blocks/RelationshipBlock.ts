import type { Block } from 'payload'

export const RelationshipBlock: Block = {
  slug: 'relationship-block',
  interfaceName: 'RelationshipBlock',
  fields: [
    {
      name: 'relationship',
      type: 'relationship',
      relationTo: 'media',
      required: true,
    },
  ],
}
