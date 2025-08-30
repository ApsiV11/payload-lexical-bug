import type { Block } from 'payload'

export const UploadBlock: Block = {
  slug: 'upload-block',
  interfaceName: 'UploadBlock',
  fields: [
    {
      name: 'upload',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
}
