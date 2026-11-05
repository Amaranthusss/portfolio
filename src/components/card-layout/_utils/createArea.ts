import type { CardLayoutComponent } from '../card-layout.interface';

export function createArea(area: Lowercase<keyof CardLayoutComponent>): string {
  return `"${area} ${area}"`;
}
