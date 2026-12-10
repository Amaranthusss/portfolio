import { AnchorButton } from '../button/_components/anchor-button/anchor-button';
import { Icon } from '../icon/icon';

import type { ProjectLinkButtonProps } from './project-link-button.interface';

export function ProjectLinkButton({ link }: ProjectLinkButtonProps) {
  return (
    <AnchorButton
      key={link.key}
      href={link.url}
      target={link.isExternal ? '_blank' : undefined}
    >
      {link.label}
      {link.icon && <Icon icon={link.icon} height={'var(--font-size-xl)'} />}
    </AnchorButton>
  );
}
