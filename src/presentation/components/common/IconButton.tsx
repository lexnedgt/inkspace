import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@lib/utils/cn';

export type IconButtonSize = 'sm' | 'md' | 'lg';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: IconButtonSize;
  active?: boolean;
  label: string;
}

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

/**
 * A circular/rounded-square icon-only button. `label` is required and is
 * used as the accessible name (aria-label) even when no visible text
 * accompanies the icon.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ size = 'md', active = false, label, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        aria-label={label}
        title={label}
        className={cn(
          'inline-flex items-center justify-center rounded-full',
          'text-ink/70 dark:text-paper/70',
          'transition-[background-color,color,transform] duration-200 ease-glass active:scale-[0.94]',
          'hover:bg-ink/5 hover:text-ink dark:hover:bg-paper/10 dark:hover:text-paper',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prussian-400',
          'disabled:opacity-35 disabled:pointer-events-none disabled:active:scale-100',
          active && 'bg-prussian-500/10 text-prussian-700 dark:text-prussian-300',
          SIZE_CLASSES[size],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';
