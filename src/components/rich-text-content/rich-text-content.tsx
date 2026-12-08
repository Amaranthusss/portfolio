import { RichText } from '@payloadcms/richtext-lexical/react';

import { portfolioLighthouseCategoriesConverter } from '../portfolio-lighthouse-categories/portfolio-lighthouse-categories.converter';
import { lighthouseCategoryConverter } from '../lighthouse-category/lighthouse-category.converter';

import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react';
import type { RichTextContentProps } from './rich-text-content.interface';

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  blocks: {
    lighthouseCategory: lighthouseCategoryConverter,
    portfolioLighthouseCategories: portfolioLighthouseCategoriesConverter,
  },
});

export function RichTextContent({
  content,
  ...props
}: RichTextContentProps): React.ReactElement {
  return <RichText data={content} converters={converters} {...props} />;
}
