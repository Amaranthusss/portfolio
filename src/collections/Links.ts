import { revalidatePublicationsAfterDelete } from '@/services/cache/revalidatePublications';
import { revalidateProjectsAfterDelete } from '@/services/cache/revalidateProjects';
import { revalidatePublications } from '@/services/cache/revalidatePublications';
import { revalidateProjects } from '@/services/cache/revalidateProjects';

import type { CollectionConfig } from 'payload';

import { IconName } from '@/components/icon/icon.config';

export const Links: CollectionConfig = {
  slug: 'links',

  hooks: {
    afterChange: [revalidateProjects, revalidatePublications],
    afterDelete: [
      revalidateProjectsAfterDelete,
      revalidatePublicationsAfterDelete,
    ],
  },

  admin: {
    useAsTitle: 'key',
  },

  fields: [
    {
      name: 'key',
      type: 'text',
      required: true,
    },

    {
      name: 'label',
      type: 'text',
      required: true,
      localized: true,
    },

    {
      name: 'url',
      type: 'text',
      required: true,
      localized: true,
    },

    {
      name: 'isExternal',
      type: 'checkbox',
      required: true,
    },

    {
      name: 'icon',
      type: 'select',
      options: Object.values(IconName),
    },
  ],
};
