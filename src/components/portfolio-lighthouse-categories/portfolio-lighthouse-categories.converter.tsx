import { PortfolioLighthouseCategories } from './portfolio-lighthouse-categories';

import type { SerializedBlockNode } from '@payloadcms/richtext-lexical';
import type { JSXConverter } from '@payloadcms/richtext-lexical/react';

export const portfolioLighthouseCategoriesConverter: JSXConverter<
  SerializedBlockNode
> = () => {
  return <PortfolioLighthouseCategories />;
};
