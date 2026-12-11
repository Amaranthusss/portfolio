import type { CoreTechnologiesGroupDTO } from '@/models/coreTechnologiesGroupDto';

export interface CoreTechnologiesCardProps {
  group: CoreTechnologiesGroupWithChildren;
  hideBorder?: boolean;
}

export type CoreTechnologiesGroupWithChildren = CoreTechnologiesGroupDTO & {
  children: CoreTechnologiesGroupWithChildren[];
};
