import { useLiveQuery } from 'dexie-react-hooks';
import { db, ROOT_SENTINEL, type FolderRecord } from '@core/infrastructure/db/InkSpaceDB';
import { folderService } from '@core/infrastructure/container';
import type { Folder, CreateFolderInput, UpdateFolderInput } from '@core/domain/entities/Folder';

function toDomain(record: FolderRecord): Folder {
  return {
    ...record,
    parentId: record.parentId === ROOT_SENTINEL ? null : record.parentId,
  };
}

/**
 * Reactive read model for all Folders, backed by Dexie's liveQuery so the
 * UI updates automatically whenever the underlying IndexedDB table changes
 * (including from other tabs). Writes always go through `folderService` so
 * business rules stay centralized in the application layer.
 */
export function useFolders() {
  const folders = useLiveQuery(
    async () => (await db.folders.orderBy('sortOrder').toArray()).map(toDomain),
    [],
    [],
  );

  return {
    folders: folders ?? [],
    isLoading: folders === undefined,
    createFolder: (input: CreateFolderInput) => folderService.create(input),
    renameFolder: (id: string, name: string) => folderService.rename(id, name),
    updateFolder: (id: string, input: UpdateFolderInput) => folderService.update(id, input),
    reorderFolders: (orderedIds: string[]) => folderService.reorder(orderedIds),
    duplicateFolder: (id: string) => folderService.duplicate(id),
    deleteFolder: (id: string) => folderService.remove(id),
  };
}

export function useChildFolders(parentId: string | null) {
  const folders = useLiveQuery(
    async () =>
      (
        await db.folders
          .where('parentId')
          .equals(parentId ?? ROOT_SENTINEL)
          .sortBy('sortOrder')
      ).map(toDomain),
    [parentId],
    [],
  );

  return { folders: folders ?? [], isLoading: folders === undefined };
}
