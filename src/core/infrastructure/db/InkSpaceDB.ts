import Dexie, { type Table } from 'dexie';
import type { Folder } from '@core/domain/entities/Folder';
import type { Notebook } from '@core/domain/entities/Notebook';
import type { Note } from '@core/domain/entities/Note';

/**
 * IndexedDB does not index `null`/`undefined` property values, so a query
 * like `where('parentId').equals(null)` would silently return nothing for
 * root-level folders/notebooks. To keep the *domain* model honest
 * (`parentId: string | null`) while still being able to index and query
 * "root" items, the infrastructure layer stores this sentinel string
 * instead of `null` and maps it back to `null` at the repository boundary.
 */
export const ROOT_SENTINEL = '__root__';

export type FolderRecord = Omit<Folder, 'parentId'> & { parentId: string };
export type NotebookRecord = Omit<Notebook, 'folderId'> & { folderId: string };

/**
 * Single Dexie database for InkSpace. Each table maps 1:1 to a domain
 * entity (via its Record type). Indexes are chosen to support the queries
 * the repositories actually perform (lookups by parent/folder/notebook +
 * sort order).
 */
export class InkSpaceDB extends Dexie {
  folders!: Table<FolderRecord, string>;
  notebooks!: Table<NotebookRecord, string>;
  notes!: Table<Note, string>;

  constructor() {
    super('inkspace-db');

    this.version(1).stores({
      folders: 'id, parentId, sortOrder, updatedAt',
      notebooks: 'id, folderId, isTrashed, isPinned, sortOrder, updatedAt',
      notes: 'id, notebookId, isTrashed, isPinned, isFavorite, sortOrder, updatedAt',
    });
  }
}

export const db = new InkSpaceDB();
