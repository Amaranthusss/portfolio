import { ArticleCloseButton } from './_components/article-close-button/article-close-button';
import { ProjectLinkButton } from '../project-link-button/project-link-button';
import { SkillTagList } from '../skill-tag-list/skill-tag-list';

import type { ArticleProps } from './article.interface';
import type { LinkDTO } from '@/models/linkDto';

import styles from './article.module.scss';

export function Article({
  title,
  links,
  skills,
  children,
}: ArticleProps): React.ReactNode {
  return (
    <article className={styles.article}>
      <div className={styles.content}>
        <div className={styles.header}>
          <div />

          <h1 className={styles.title}>{title}</h1>

          <ArticleCloseButton className={styles.close_button} />
        </div>

        <div className={styles.links}>
          {links.map((link: LinkDTO): React.ReactNode => (
            <ProjectLinkButton key={link.key} link={link} />
          ))}
        </div>

        {children}

        <SkillTagList skills={skills} className={styles.skill_tag_list} />
      </div>
    </article>
  );
}
