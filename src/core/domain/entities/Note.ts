import type { AccentColor } from '../value-objects/Color';
import type { NoteContent } from '../value-objects/NoteContent';

/**
 * The kind of payload a Note carries.
 */
export type NoteKind = 'text' | 'drawing' | 'mixed';

export interface Note {
  id: string;
  notebookId: string;
  title: string;
  preview: string;
  kind: NoteKind;
  color: AccentColor;
  isPinned: boolean;
  isTrashed: boolean;
  isFavorite: boolean;
  sortOrder: number;
  content: NoteContent;
  createdAt: number;
  updatedAt: number;
}

export interface CreateNoteInput {
  notebookId: string;
  title?: string;
  kind?: NoteKind;
  color?: AccentColor;
  content?: NoteContent;
}

export interface UpdateNoteInput {
  title?: string;
  preview?: string;
  color?: AccentColor;
  isPinned?: boolean;
  isTrashed?: boolean;
  isFavorite?: boolean;
  sortOrder?: number;
  content?: NoteContent;
}
