import type { AccentColor } from '@core/domain/value-objects/Color';

/**
 * Maps each AccentColor to concrete Tailwind classes. Centralized here so
 * that adding/renaming a color never requires touching component code.
 */
export const ACCENT_COLOR_STYLES: Record<
  AccentColor,
  { dot: string; text: string; bg: string; ring: string; label: string }
> = {
  ink: {
    dot: 'bg-ink-soft',
    text: 'text-ink-soft dark:text-paper',
    bg: 'bg-ink-soft/10 dark:bg-paper/10',
    ring: 'ring-ink-soft/30',
    label: 'Tinta',
  },
  prussian: {
    dot: 'bg-prussian-600',
    text: 'text-prussian-700 dark:text-prussian-300',
    bg: 'bg-prussian-500/10',
    ring: 'ring-prussian-500/30',
    label: 'Prusia',
  },
  gold: {
    dot: 'bg-gold-400',
    text: 'text-gold-600 dark:text-gold-300',
    bg: 'bg-gold-400/10',
    ring: 'ring-gold-400/30',
    label: 'Oro',
  },
  sage: {
    dot: 'bg-emerald-600',
    text: 'text-emerald-700 dark:text-emerald-300',
    bg: 'bg-emerald-500/10',
    ring: 'ring-emerald-500/30',
    label: 'Salvia',
  },
  clay: {
    dot: 'bg-orange-700',
    text: 'text-orange-800 dark:text-orange-300',
    bg: 'bg-orange-600/10',
    ring: 'ring-orange-600/30',
    label: 'Arcilla',
  },
  plum: {
    dot: 'bg-purple-700',
    text: 'text-purple-800 dark:text-purple-300',
    bg: 'bg-purple-600/10',
    ring: 'ring-purple-600/30',
    label: 'Ciruela',
  },
  slate: {
    dot: 'bg-slate-500',
    text: 'text-slate-700 dark:text-slate-300',
    bg: 'bg-slate-500/10',
    ring: 'ring-slate-500/30',
    label: 'Pizarra',
  },
  rose: {
    dot: 'bg-rose-600',
    text: 'text-rose-700 dark:text-rose-300',
    bg: 'bg-rose-600/10',
    ring: 'ring-rose-600/30',
    label: 'Rosa',
  },
};
