import type { PersonDTO } from './personDto';
import type { SkillDTO } from './skillDto';
import type { LinkDTO } from './linkDto';

export interface PublicationDTO {
  id: number;
  slug: string;
  publishDate: Date;
  url: string;
  title: string;
  description: string;
  publisher: string;
  keywords: string[];
  authors: PersonDTO[];
  skills: SkillDTO[];
  links: LinkDTO[];
}
