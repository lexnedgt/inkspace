import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@lib/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-prussian-700 text-paper-soft hover:bg-prussian-800 shadow-soft dark:bg-prussian-500 dark:hover:bg-prussian-400 dark:text-ink',
  secondary:
    'bg-white/70 text-ink hover:bg-white/90 border border-line-light dark:bg-ink-muted/60 dark:text-paper dark:border-line-dark dark:hover:bg-ink-muted',
  ghost: 'bg-transparent text-ink/70 hover:bg-ink/5 dark:text-paper/70 dark:hover:bg-paper/10',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
};

/**
 * Base action control for InkSpace. Uses a plain <button> with CSS-driven
 * micro-interaction (active:scale) rather than Framer Motion, so its event
 * typings stay fully compatible with native form/button semantics.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-xl font-medium',
          'transition-[background-color,color,transform] duration-200 ease-glass active:scale-[0.97]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prussian-400 focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus-visible:ring-offset-ink',
          'disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100',
          VARIANT_CLASSES[variant],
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

Button.displayName = 'Button';
