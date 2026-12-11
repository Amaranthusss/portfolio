import { Image } from '@/components/image/image';
import { Icon } from '@/components/icon/icon';

import type { CoreTechnologiesGroupWithChildren } from './core-technologies-card.interface';
import type { CoreTechnologiesCardProps } from './core-technologies-card.interface';
import type { CoreTechnologiesNodeDTO } from '@/models/coreTechnologiesNodeDto';

import styles from './core-technologies-card.module.scss';

export function CoreTechnologiesCard({
  group,
  hideBorder,
}: CoreTechnologiesCardProps): React.ReactNode {
  return (
    <div
      className={styles.card}
      style={{
        border: hideBorder ? 'none' : undefined,
        paddingInline: hideBorder ? 'var(--space-0)' : undefined,
      }}
    >
      <b className={styles.title} style={{ color: group.color }}>
        {group.title}
        {group.icon && <Icon icon={group.icon} />}
      </b>

      <p className={styles.description}>{group.description}</p>

      <div className={styles.nodes}>
        {group.nodes.map((node: CoreTechnologiesNodeDTO): React.ReactNode => (
          <div className={styles.node} key={node.title}>
            {node.icon && (
              <Image
                src={node.icon.url}
                alt={node.title}
                width={node.icon.width}
                height={node.icon.height}
                style={{ height: 24, width: 'auto' }}
              />
            )}
            {node.title}
          </div>
        ))}
      </div>

      <div className={styles.children}>
        {group.children.map(
          (child: CoreTechnologiesGroupWithChildren): React.ReactNode => (
            <CoreTechnologiesCard key={child.slug} group={child} />
          )
        )}
      </div>
    </div>
  );
}
