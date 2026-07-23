import type { AccentColor } from './Color';

/**
 * A Notebook's editable cover. `kind: 'color'` paints the accent color as a
 * gradient banner (the default, zero-config option); `kind: 'pattern'`
 * reuses a CanvasTemplate as a textured cover; `kind: 'image'` lets the
 * person paste any image URL as a custom cover photo.
 */
export type NotebookCover =
  | { kind: 'color'; color: AccentColor }
  | { kind: 'pattern'; pattern: 'lined' | 'grid' | 'dotted'; color: AccentColor }
  | { kind: 'image'; url: string };

export function defaultCover(color: AccentColor): NotebookCover {
  return { kind: 'color', color };
}
