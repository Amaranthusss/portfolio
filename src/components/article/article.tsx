import { ArticleCloseButton } from './_components/article-close-button/article-close-button';
import { SkillTagList } from '../skill-tag-list/skill-tag-list';
import { LinkButton } from '../link-button/link-button';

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
          {links.map(({ key, ...link }: LinkDTO): React.ReactNode => (
            <LinkButton key={key} {...link} />
          ))}
        </div>

        {children}

        <SkillTagList skills={skills} className={styles.skill_tag_list} />
      </div>
    </article>
  );
}
