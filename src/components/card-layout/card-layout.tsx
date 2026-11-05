import { useClassName } from '@/hooks/useClassName';

import { Children, isValidElement } from 'react';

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

  let isHeader: boolean = false;
  let isIcon: boolean = false;

  const createArea = (area: Lowercase<keyof CardLayoutComponent>): string => {
    return `"${area} ${area}"`;
  };

  const sectionsData: SectionData[] =
    Children.map(children, (child) => {
      let name: Lowercase<keyof CardLayoutComponent> | null = null;

      if (!isValidElement<CardLayoutSectionProps>(child)) return null;

      if (child.type === CardLayout.Icon) name = iconArea;
      else if (child.type === CardLayout.Header) name = headerArea;
      else if (child.type === CardLayout.Content) name = contentArea;
      else if (child.type === CardLayout.Skills) name = skillsArea;
      else if (child.type === CardLayout.Footer) name = footerArea;

      if (name == null) return null;

      if (name === headerArea) isHeader = true;
      if (name === iconArea) isIcon = true;

      return { name, props: child.props };
    })?.filter((s) => s != null) ?? [];

  const gridTemplateAreas: string[] = sectionsData
    .filter((d) => d.name !== 'header' && d.name !== 'icon')
    .map((d) => createArea(d.name));

  if (isHeader && isIcon) {
    gridTemplateAreas.unshift(`"${iconArea} ${headerArea}"`);
  } else if (isHeader && !isIcon) {
    gridTemplateAreas.unshift(`"${headerArea} ${headerArea}"`);
  } else if (!isHeader && isIcon) {
    gridTemplateAreas.unshift(`"${iconArea} ${iconArea}"`);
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
