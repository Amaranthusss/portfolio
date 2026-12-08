import { CircularProgressBar } from '@/components/circular-progress-bar/circular-progress-bar';

import { useClassName } from '@/hooks/useClassName';

import type { LighthouseCategoryStatus } from './lighthouse-category.interface';
import type { LighthouseCategoryProps } from './lighthouse-category.interface';

import styles from './lighthouse-category.module.scss';

export function LighthouseCategory({
  title,
  value = 100,
}: LighthouseCategoryProps): React.ReactNode {
  const { cn, boolToClass } = useClassName();

  const status: LighthouseCategoryStatus =
    value >= 90 ? 'success' : value >= 50 ? 'warning' : 'error';

  const colors = {
    success: {
      color: 'var(--success-color)',
      bgColor: 'var(--success-shadow-color)',
    },
    warning: {
      color: 'var(--warning-color)',
      bgColor: 'var(--warning-shadow-color)',
    },
    error: {
      color: 'var(--error-color)',
      bgColor: 'var(--error-shadow-color)',
    },
  } as const;

  const valueClassName: string = cn(
    boolToClass(status === 'success', styles.meter_value_success),
    boolToClass(status === 'warning', styles.meter_value_warning),
    boolToClass(status === 'error', styles.meter_value_error)
  );

  return (
    <CircularProgressBar
      value={value}
      title={title}
      color={colors[status].color}
      bgColor={colors[status].bgColor}
      valueClassName={valueClassName}
      renderValue={(v) => `${v}%`}
    />
  );
}
