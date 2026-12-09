import type { Block } from 'payload';

export const RichTextImageBlock = {
  slug: 'richTextImage',
  interfaceName: 'RichTextImageBlock',
  labels: {
    singular: 'Image',
    plural: 'Images',
  },
  admin: {
    group: 'Content',
  },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },

    {
      name: 'altText',
      type: 'text',
      required: true,
      admin: {
        description: 'Required for accessibility (WCAG)',
      },
    },

    {
      name: 'ariaLabel',
      type: 'text',
      admin: {
        description: 'Optional accessibility label for screen readers',
      },
    },

    {
      name: 'caption',
      type: 'text',
      admin: {
        description: 'Optional caption (e.g., "Fig. 1. Application preview")',
      },
    },

    {
      name: 'maxWidth',
      type: 'number',
      admin: {
        description: 'Max width in pixels (optional)',
      },
    },

    {
      name: 'maxHeight',
      type: 'number',
      admin: {
        description: 'Max height in pixels (optional)',
      },
    },

    {
      name: 'alignment',
      type: 'select',
      defaultValue: 'center',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
      admin: {
        description:
          'Image container alignment (affects entire figure placement)',
      },
    },

    {
      name: 'captionAlignment',
      type: 'select',
      defaultValue: 'center',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
      admin: {
        description:
          'Caption text alignment (independent from image alignment)',
      },
    },

    {
      name: 'loading',
      type: 'select',
      defaultValue: 'eager',
      options: [
        { label: 'Eager (immediate)', value: 'eager' },
        { label: 'Lazy (on scroll)', value: 'lazy' },
      ],
      admin: {
        description: 'Image loading strategy',
      },
    },

    {
      name: 'darkModeSrc',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional image for dark theme (light theme is default)',
      },
    },
  ],
} satisfies Block;
