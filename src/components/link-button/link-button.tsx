import { AnchorButton } from '../button/_components/anchor-button/anchor-button';
import { Icon } from '../icon/icon';

import type { LinkButtonProps } from './link-button.interface';

export function LinkButton({ url, icon, label, isExternal }: LinkButtonProps) {
  return (
    <AnchorButton
      href={url}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      {label}
      {icon && <Icon icon={icon} height={'var(--font-size-xl)'} />}
    </AnchorButton>
  );
}
