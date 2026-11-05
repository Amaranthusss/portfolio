import { useClassName } from '@/hooks/useClassName';

import { Children, isValidElement } from 'react';
import { createArea } from './_utils/createArea';

import type { CardLayoutSectionProps } from './card-layout.interface';
import type { CardLayoutComponent } from './card-layout.interface';
import type { CardLayoutProps } from './card-layout.interface';
import type { SectionData } from './card-layout.interface';

import styles from './card-layout.module.scss';

const iconArea: Lowercase<keyof CardLayoutComponent> = 'icon';
const headerArea: Lowercase<keyof CardLayoutComponent> = 'header';
const contentArea: Lowercase<keyof CardLayoutComponent> = 'content';
const skillsArea: Lowercase<keyof CardLayoutComponent> = 'skills';
const footerArea: Lowercase<keyof CardLayoutComponent> = 'footer';

export const CardLayout: CardLayoutComponent = ({
  style,
  children,
  className,
}: CardLayoutProps) => {
  const { cn } = useClassName();

  const sectionsData: SectionData[] =
    Children.map(children, (child): SectionData | null => {
      let name: Lowercase<keyof CardLayoutComponent> | null = null;

      if (!isValidElement<CardLayoutSectionProps>(child)) return null;

      if (child.type === CardLayout.Icon) name = iconArea;
      else if (child.type === CardLayout.Header) name = headerArea;
      else if (child.type === CardLayout.Content) name = contentArea;
      else if (child.type === CardLayout.Skills) name = skillsArea;
      else if (child.type === CardLayout.Footer) name = footerArea;

      if (name == null) return null;

      return { name, props: child.props };
    })?.filter((s) => s != null) ?? [];

  const hasHeader: boolean = sectionsData.some(
    ({ name }) => name === headerArea
  );

  const hasIcon: boolean = sectionsData.some(({ name }) => name === iconArea);

  const gridTemplateAreas: string[] = sectionsData
    .filter((d) => d.name !== headerArea && d.name !== iconArea)
    .map((d) => createArea(d.name));

  if (hasHeader && hasIcon) {
    gridTemplateAreas.unshift(`"${iconArea} ${headerArea}"`);
  } else if (hasHeader || hasIcon) {
    const area: Lowercase<keyof CardLayoutComponent> = hasHeader
      ? headerArea
      : iconArea;

    gridTemplateAreas.unshift(createArea(area));
  }

  const gridTemplateRows: string = gridTemplateAreas
    .map((area) => (area === createArea(contentArea) ? '1fr' : 'auto'))
    .join(' ');

  const customStyle: CustomCSSProperties = {
    gridTemplateRows,
    gridTemplateAreas: gridTemplateAreas.join(' '),
    ...style,
  };

  return (
    <div style={customStyle} className={cn(styles.card_layout, className)}>
      {sectionsData.map(({ name, props }: SectionData): React.ReactNode => {
        return (
          <div
            key={name}
            style={props.style}
            className={cn(styles[name], props.className)}
          >
            {props.children}
          </div>
        );
      })}
    </div>
  );
};

CardLayout.Icon = ({ children }) => <>{children}</>;
CardLayout.Header = ({ children }) => <>{children}</>;
CardLayout.Skills = ({ children }) => <>{children}</>;
CardLayout.Content = ({ children }) => <>{children}</>;
CardLayout.Footer = ({ children }) => <>{children}</>;
