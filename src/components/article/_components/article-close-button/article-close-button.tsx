'use client';
import { Button } from '@/components/button/button';
import { Icon } from '@/components/icon/icon';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { useEffect } from 'react';

import { Route } from '@/constants/Route';

export function ArticleCloseButton({
  className,
}: {
  className?: string;
}): React.ReactNode {
  const router = useRouter();
  const t = useTranslations('projects-and-realisations');

  useEffect((): (() => void) => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (
        event.key !== 'Escape' ||
        event.defaultPrevented ||
        event.isComposing ||
        document.querySelector('[role="dialog"], dialog[open]')
      ) {
        return;
      }

      router.push(Route.ProjectsAndRealisations);
    };

    document.addEventListener('keydown', handleKeyDown);

    return (): void => document.removeEventListener('keydown', handleKeyDown);
  }, [router]);

  return (
    <Button
      square
      mode={'text'}
      type={'button'}
      tooltip={t('close-details')}
      className={className}
      onClick={(): void => router.push(Route.ProjectsAndRealisations)}
    >
      <Icon icon={Icon.All.Close} aria-hidden={'true'} />
    </Button>
  );
}
