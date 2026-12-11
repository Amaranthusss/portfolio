import { CoreTechnologiesCard } from './_components/core-technologies-card';

import { useCoreTechnologiesHierarchy } from './_hooks/useCoreTechnologiesHierarchy';

import type { CoreTechnologiesGroupWithChildren } from './_components/core-technologies-card.interface';
import type { CoreTechnologiesCardsProps } from './core-technologies-cards.interface';

import styles from './core-technologies-cards.module.scss';

export function CoreTechnologiesCards({ groups }: CoreTechnologiesCardsProps) {
  const { jsProgramming, common } = useCoreTechnologiesHierarchy(groups);

  return (
    <>
      <div className={styles.group}>
        {jsProgramming.map(
          (group: CoreTechnologiesGroupWithChildren): React.ReactNode => (
            <CoreTechnologiesCard key={group.slug} group={group} />
          )
        )}
      </div>

      <div className={styles.group}>
        {common.map(
          (group: CoreTechnologiesGroupWithChildren): React.ReactNode => (
            <CoreTechnologiesCard key={group.slug} group={group} />
          )
        )}
      </div>
    </>
  );
}
