/**
 * A constrained palette of accent colors usable across notebooks, folders and tags.
 * Kept as a value object (not a free string) so the UI can always render a
 * consistent, curated set of swatches instead of arbitrary hex values.
 */
export const ACCENT_COLORS = [
  'ink',
  'prussian',
  'gold',
  'sage',
  'clay',
  'plum',
  'slate',
  'rose',
] as const;

export type AccentColor = (typeof ACCENT_COLORS)[number];

export const DEFAULT_ACCENT_COLOR: AccentColor = 'prussian';

export function isAccentColor(value: string): value is AccentColor {
  return (ACCENT_COLORS as readonly string[]).includes(value);
}
