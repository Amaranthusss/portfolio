import type { PropsWithChildren } from 'react';
import type { SkillDTO } from '@/models/skillDto';

export interface ArticleProps extends PropsWithChildren {
  title: string;
  skills: SkillDTO[];
}
