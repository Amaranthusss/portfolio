import type { PropsWithChildren } from 'react';
import type { ButtonProps } from '../button/button.interface';

export interface PopoverProps extends PropsWithChildren {
  triggerProps: Omit<ButtonProps, 'onClick' | 'ref'>;
  open?: boolean;
  popoverClassName?: string;
  closeButton?: boolean;
  defaultOpen?: boolean;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  onOpenChange?: (open: boolean) => void;
}
