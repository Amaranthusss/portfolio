import type { Block } from 'payload';

export const LighthouseCategoryBlock = {
  slug: 'lighthouseCategory',
  interfaceName: 'LighthouseCategoryBlock',
  labels: {
    singular: 'Lighthouse category',
    plural: 'Lighthouse categories',
  },
  admin: {
    group: 'Portfolio',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'value',
      type: 'number',
      required: true,
      min: 0,
      max: 100,
      defaultValue: 100,
    },
  ],
} satisfies Block;
