import { revalidatePortfolioDocumentation } from '@/services/cache/revalidatePortfolioDocumentation';
import { lexicalEditor } from '@payloadcms/richtext-lexical';

import type { GlobalConfig } from 'payload';

export const PortfolioDocumentation: GlobalConfig = {
  slug: 'portfolio-documentation',

  hooks: {
    afterChange: [revalidatePortfolioDocumentation],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      localized: true,
      editor: lexicalEditor(),
    },
  ],
};
