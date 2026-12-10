import type { PropsWithChildren } from 'react';
import type { SkillDTO } from '@/models/skillDto';
import type { LinkDTO } from '@/models/linkDto';

export interface ArticleProps extends PropsWithChildren {
  title: string;
  links: LinkDTO[];
  skills: SkillDTO[];
}
