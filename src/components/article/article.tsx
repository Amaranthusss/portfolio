import { SkillTagList } from '../skill-tag-list/skill-tag-list';

import type { ArticleProps } from './article.interface';

import styles from './article.module.scss';

export function Article({
  title,
  skills,
  children,
}: ArticleProps): React.ReactNode {
  return (
    <main className={styles.article}>
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>

        {children}

        <SkillTagList skills={skills} className={styles.skill_tag_list} />
      </div>
    </main>
  );
}
