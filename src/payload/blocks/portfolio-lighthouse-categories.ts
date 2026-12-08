import type { Block } from 'payload';

export const PortfolioLighthouseCategoriesBlock = {
  slug: 'portfolioLighthouseCategories',
  interfaceName: 'PortfolioLighthouseCategoriesBlock',
  labels: {
    singular: 'Portfolio lighthouse categories',
    plural: 'Portfolio lighthouse categories',
  },
  admin: {
    group: 'Portfolio',
  },
  fields: [],
} satisfies Block;
