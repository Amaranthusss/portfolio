import { CoreTechnologiesSlug } from '@/seeds/constants/coreTechnologiesSlug';

import type { CoreTechnologiesGroupWithChildren } from '../_components/core-technologies-card.interface';
import type { CoreTechnologiesGroupDTO } from '@/models/coreTechnologiesGroupDto';

export function useCoreTechnologiesHierarchy(
  groups: CoreTechnologiesGroupDTO[]
): {
  jsProgramming: CoreTechnologiesGroupWithChildren[];
  common: CoreTechnologiesGroupWithChildren[];
} {
  const groupsBySlug = new Map<string, CoreTechnologiesGroupWithChildren>();
  const parentedSlugs: Set<string> = new Set<string>();
  const visiting: Set<string> = new Set<string>();
  const visited: Set<string> = new Set<string>();
  const common: CoreTechnologiesGroupWithChildren[] = [];

  groups.forEach((group: CoreTechnologiesGroupDTO): void => {
    if (groupsBySlug.has(group.slug)) {
      return console.error(
        `Duplicate core technologies group slug: ${group.slug}`
      );
    }

    groupsBySlug.set(group.slug, { ...group, children: [] });
  });

  groupsBySlug.forEach((child: CoreTechnologiesGroupWithChildren): void => {
    const references: Set<string> = new Set<string>(child.references);

    references.forEach((reference: string): void => {
      const parent: CoreTechnologiesGroupWithChildren | undefined =
        groupsBySlug.get(reference);

      if (parent != null) {
        parent.children.push(child);
      } else {
        console.error(
          `Unknown parent "${reference}" for core technologies group "${child.slug}"`
        );
      }
    });
  });

  const visit = (group: CoreTechnologiesGroupWithChildren): void => {
    if (visited.has(group.slug)) return;

    visiting.add(group.slug);

    group.children = group.children.filter(
      (child: CoreTechnologiesGroupWithChildren): boolean => {
        if (visiting.has(child.slug)) {
          console.error(
            `Cycle in core technologies groups: "${group.slug}" -> "${child.slug}"`
          );

          return false;
        }

        visit(child);

        return true;
      }
    );

    visiting.delete(group.slug);
    visited.add(group.slug);
  };

  groupsBySlug.forEach(visit);

  const jsGroup: CoreTechnologiesGroupWithChildren | undefined =
    groupsBySlug.get(CoreTechnologiesSlug.JSLanguages);

  groupsBySlug.forEach((group: CoreTechnologiesGroupWithChildren): void => {
    group.children = group.children.filter(
      (child: CoreTechnologiesGroupWithChildren): boolean =>
        child.slug !== CoreTechnologiesSlug.JSLanguages
    );

    group.children.forEach((child: CoreTechnologiesGroupWithChildren): void => {
      parentedSlugs.add(child.slug);
    });
  });

  groupsBySlug.forEach((group: CoreTechnologiesGroupWithChildren): void => {
    const isCommon: boolean =
      group.slug !== CoreTechnologiesSlug.JSLanguages &&
      parentedSlugs.has(group.slug) === false;

    if (isCommon) common.push(group);
  });

  const jsProgramming: CoreTechnologiesGroupWithChildren[] =
    jsGroup != null ? jsGroup.children : [];

  return { jsProgramming, common };
}
