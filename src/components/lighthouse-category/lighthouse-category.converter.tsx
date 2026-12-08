import { LighthouseCategory } from './lighthouse-category';

import type { LighthouseCategoryProps } from './lighthouse-category.interface';
import type { SerializedBlockNode } from '@payloadcms/richtext-lexical';
import type { JSXConverterArgs } from '@payloadcms/richtext-lexical/react';
import type { JSXConverter } from '@payloadcms/richtext-lexical/react';

export const lighthouseCategoryConverter: JSXConverter<
  SerializedBlockNode<LighthouseCategoryProps>
> = (args: JSXConverterArgs<SerializedBlockNode<LighthouseCategoryProps>>) => {
  const { node } = args;
  const { title, value } = node.fields;

  if (typeof title !== 'string' || typeof value !== 'number') {
    throw new TypeError('Invalid Lighthouse category block data.');
  }

  return <LighthouseCategory title={title} value={value} />;
};
