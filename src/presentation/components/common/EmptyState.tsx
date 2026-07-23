import type { ReactNode } from 'react';
import { cn } from '@lib/utils/cn';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/** Standard empty/zero-state used across Dashboard, Notebooks and Trash. */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl2 border border-dashed border-line-light px-6 py-16 text-center dark:border-line-dark',
        className,
      )}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ink/5 text-ink/50 dark:bg-paper/10 dark:text-paper/50">
        {icon}
      </div>
      <h3 className="font-display text-lg font-medium text-ink dark:text-paper">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm text-ink/55 dark:text-paper/55">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
