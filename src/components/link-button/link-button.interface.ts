import type { LinkDTO } from '@/models/linkDto';

export type LinkButtonProps = Omit<LinkDTO, 'key'>;
