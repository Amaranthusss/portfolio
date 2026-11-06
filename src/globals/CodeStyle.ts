import { revalidateCodeStyle } from '@/services/cache/revalidateCodeStyle';
import { lexicalEditor } from '@payloadcms/richtext-lexical';

import type { GlobalConfig } from 'payload';

export const CodeStyle: GlobalConfig = {
  slug: 'code-style',

  hooks: {
    afterChange: [revalidateCodeStyle],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      editor: lexicalEditor(),
    },
  ],
};
