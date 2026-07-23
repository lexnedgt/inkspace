import type { AccentColor } from '../value-objects/Color';
import type { IconValue } from '../value-objects/IconValue';

/**
 * A Folder groups Notebooks (and, optionally, other Folders) hierarchically.
 * Folders are purely organizational: they hold no content themselves.
 */
export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  icon: IconValue;
  color: AccentColor;
  sortOrder: number;
  createdAt: number;
  updatedAt: number;
}

export interface CreateFolderInput {
  name: string;
  parentId?: string | null;
  icon?: IconValue;
  color?: AccentColor;
}

export interface UpdateFolderInput {
  name?: string;
  parentId?: string | null;
  icon?: IconValue;
  color?: AccentColor;
  sortOrder?: number;
}
