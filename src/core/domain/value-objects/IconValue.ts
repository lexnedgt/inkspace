/**
 * Represents the visual glyph attached to a Folder or Notebook.
 * It can either be a semantic Lucide icon name (kind: 'icon') or a
 * free emoji character chosen by the user (kind: 'emoji').
 */
export type IconValue =
  | { kind: 'icon'; name: string }
  | { kind: 'emoji'; value: string };

export const DEFAULT_NOTEBOOK_ICON: IconValue = { kind: 'icon', name: 'BookOpen' };
export const DEFAULT_FOLDER_ICON: IconValue = { kind: 'icon', name: 'Folder' };
