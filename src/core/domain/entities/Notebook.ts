import type { AccentColor } from '../value-objects/Color';
import type { IconValue } from '../value-objects/IconValue';
import type { NotebookCover } from '../value-objects/NotebookCover';

/**
 * A Notebook is a collection of Notes. It optionally belongs to a Folder.
 */
export interface Notebook {
  id: string;
  name: string;
  folderId: string | null;
  icon: IconValue;
  color: AccentColor;
  cover: NotebookCover;
  isPinned: boolean;
  isTrashed: boolean;
  sortOrder: number;
  createdAt: number;
  updatedAt: number;
}

export interface CreateNotebookInput {
  name: string;
  folderId?: string | null;
  icon?: IconValue;
  color?: AccentColor;
  cover?: NotebookCover;
}

export interface UpdateNotebookInput {
  name?: string;
  folderId?: string | null;
  icon?: IconValue;
  color?: AccentColor;
  cover?: NotebookCover;
  isPinned?: boolean;
  isTrashed?: boolean;
  sortOrder?: number;
}
