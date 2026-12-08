import type { SerializedListItemNode } from '@payloadcms/richtext-lexical';
import type { SerializedBlockNode } from '@payloadcms/richtext-lexical';
import type { DefaultNodeTypes } from '@payloadcms/richtext-lexical';
import type { TypedEditorState } from '@payloadcms/richtext-lexical';

import type { Project, Skill } from '../../../payload-types';
import type { MediaFilePath } from '@/models/mediaFilePath';
import type { LinkKey } from '../constants/linkKey';
import type { Locale } from '@/i18n/locale';

type SerializedListItemNodeWithOptionalChecked = Omit<
  SerializedListItemNode,
  'checked'
> & {
  checked?: boolean;
};

type ProjectSeedEditorNodeTypes =
  | Exclude<DefaultNodeTypes, SerializedListItemNode>
  | SerializedListItemNodeWithOptionalChecked
  | SerializedBlockNode;

export type ProjectSeedEditorState =
  TypedEditorState<ProjectSeedEditorNodeTypes>;

export interface ProjectTranslationSeedData {
  name: string;
  subname?: string;
  description?: string;
  content: ProjectSeedEditorState;
}

export interface ProjectSeedData {
  slug: string;
  category: Project['category'];
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  thumbnail?: MediaFilePath;
  skills: Skill['key'][];
  coreSkills: ProjectSeedData['skills'];
  links?: LinkKey[];
  translations: { [locale in Locale]: ProjectTranslationSeedData };
}
