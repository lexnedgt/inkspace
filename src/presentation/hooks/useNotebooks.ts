import { useLiveQuery } from 'dexie-react-hooks';
import { db, ROOT_SENTINEL, type NotebookRecord } from '@core/infrastructure/db/InkSpaceDB';
import { notebookService } from '@core/infrastructure/container';
import type { Notebook, CreateNotebookInput, UpdateNotebookInput } from '@core/domain/entities/Notebook';
import type { NotebookCover } from '@core/domain/value-objects/NotebookCover';
import { defaultCover } from '@core/domain/value-objects/NotebookCover';

function toDomain(record: NotebookRecord): Notebook {
  return {
    ...record,
    folderId: record.folderId === ROOT_SENTINEL ? null : record.folderId,
    cover: record.cover ?? defaultCover(record.color),
  };
}

export function useNotebooks(folderId: string | null | 'all' = 'all') {
  const notebooks = useLiveQuery(
    async () => {
      if (folderId === 'all') {
        const all = await db.notebooks.orderBy('sortOrder').toArray();
        return all.filter((record) => !record.isTrashed).map(toDomain);
      }
      const records = await db.notebooks
        .where('folderId')
        .equals(folderId ?? ROOT_SENTINEL)
        .and((record) => !record.isTrashed)
        .sortBy('sortOrder');
      return records.map(toDomain);
    },
    [folderId],
    [],
  );

  return {
    notebooks: notebooks ?? [],
    isLoading: notebooks === undefined,
    createNotebook: (input: CreateNotebookInput) => notebookService.create(input),
    renameNotebook: (id: string, name: string) => notebookService.rename(id, name),
    updateNotebook: (id: string, input: UpdateNotebookInput) => notebookService.update(id, input),
    updateCover: (id: string, cover: NotebookCover) => notebookService.updateCover(id, cover),
    togglePinned: (id: string, isPinned: boolean) => notebookService.togglePinned(id, isPinned),
    reorderNotebooks: (orderedIds: string[]) => notebookService.reorder(orderedIds),
    duplicateNotebook: (id: string) => notebookService.duplicate(id),
    trashNotebook: (id: string) => notebookService.moveToTrash(id),
    restoreNotebook: (id: string) => notebookService.restoreFromTrash(id),
    deleteNotebook: (id: string) => notebookService.remove(id),
  };
}

export function usePinnedNotebooks() {
  const notebooks = useLiveQuery(
    async () =>
      (await db.notebooks.filter((record) => record.isPinned && !record.isTrashed).sortBy('sortOrder')).map(
        toDomain,
      ),
    [],
    [],
  );

  return { notebooks: notebooks ?? [], isLoading: notebooks === undefined };
}

export function useTrashedNotebooks() {
  const notebooks = useLiveQuery(
    async () => (await db.notebooks.filter((record) => record.isTrashed).sortBy('updatedAt')).map(toDomain),
    [],
    [],
  );

  return {
    notebooks: notebooks ?? [],
    isLoading: notebooks === undefined,
    restoreNotebook: (id: string) => notebookService.restoreFromTrash(id),
    deleteNotebook: (id: string) => notebookService.remove(id),
  };
}
