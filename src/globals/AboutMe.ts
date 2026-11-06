import { revalidateAboutMe } from '@/services/cache/revalidateAboutMe';
import { lexicalEditor } from '@payloadcms/richtext-lexical';

import type { GlobalConfig } from 'payload';

export const AboutMe: GlobalConfig = {
  slug: 'about-me',

  hooks: {
    afterChange: [revalidateAboutMe],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      localized: false,
      required: true,
    },
    {
      name: 'mobile',
      type: 'text',
      localized: false,
      required: true,
    },
    {
      name: 'linkedin',
      type: 'text',
      localized: false,
      required: true,
    },
    {
      name: 'welcome',
      type: 'richText',
      localized: true,
      editor: lexicalEditor(),
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      editor: lexicalEditor(),
    },
  ],
};
