import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@lib/utils/cn';

export type GlassIntensity = 'subtle' | 'regular' | 'strong';

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: GlassIntensity;
  rounded?: 'lg' | 'xl' | 'xl2' | 'xl3' | 'full';
  bordered?: boolean;
}

const INTENSITY_CLASSES: Record<GlassIntensity, string> = {
  subtle: 'bg-white/40 dark:bg-ink-soft/40 backdrop-blur-md',
  regular: 'bg-white/60 dark:bg-ink-soft/55 backdrop-blur-xl',
  strong: 'bg-white/80 dark:bg-ink-soft/75 backdrop-blur-2xl',
};

const ROUNDED_CLASSES: Record<NonNullable<GlassPanelProps['rounded']>, string> = {
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  xl2: 'rounded-xl2',
  xl3: 'rounded-xl3',
  full: 'rounded-full',
};

/**
 * The signature "Liquid Glass" surface used across InkSpace: a translucent,
 * blurred panel with a soft border and layered shadow. Every floating
 * surface (sidebar, topbar, cards, modals, popovers) is built on top of it.
 */
export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ intensity = 'regular', rounded = 'xl2', bordered = true, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          INTENSITY_CLASSES[intensity],
          ROUNDED_CLASSES[rounded],
          bordered && 'border border-line-light dark:border-line-dark',
          'shadow-glass dark:shadow-glass-dark',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

GlassPanel.displayName = 'GlassPanel';
