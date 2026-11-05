import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';

export interface CardLayoutProps extends PropsWithChildren {
  className?: string;
  style?: CSSProperties;
}

export interface CardLayoutSectionProps extends PropsWithChildren {
  className?: string;
  style?: CSSProperties;
}

export interface CardLayoutComponent {
  ({ children }: CardLayoutProps): ReactNode;
  Icon: ({ children }: CardLayoutSectionProps) => ReactNode;
  Header: ({ children }: CardLayoutSectionProps) => ReactNode;
  Skills: ({ children }: CardLayoutSectionProps) => ReactNode;
  Content: ({ children }: CardLayoutSectionProps) => ReactNode;
  Footer: ({ children }: CardLayoutSectionProps) => ReactNode;
}

export interface SectionData {
  name: Lowercase<keyof CardLayoutComponent>;
  props: CardLayoutSectionProps;
}
