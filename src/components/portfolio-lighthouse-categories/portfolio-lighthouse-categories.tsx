import { LighthouseCategory } from '../lighthouse-category/lighthouse-category';

import { useTranslations } from 'next-intl';

import styles from './portfolio-lighthouse-categories.module.scss';

export function PortfolioLighthouseCategories(): React.ReactNode {
  const t = useTranslations('homepage');

  const lighthouseCategories: string[] = [
    t('lighthouse-category.performance'),
    t('lighthouse-category.accessibility'),
    t('lighthouse-category.best-practices'),
    t('lighthouse-category.seo'),
  ];

  return (
    <div className={styles.lighthouse_categories}>
      {lighthouseCategories.map((title: string): React.ReactNode => {
        return <LighthouseCategory key={title} title={title} />;
      })}
    </div>
  );
}
