import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@core/infrastructure/db/InkSpaceDB';
import { noteService } from '@core/infrastructure/container';
import type { CreateNoteInput, UpdateNoteInput } from '@core/domain/entities/Note';

export function useNotes(notebookId: string | undefined) {
  const notes = useLiveQuery(async () => {
    if (!notebookId) return [];
    return db.notes
      .where('notebookId')
      .equals(notebookId)
      .and((note) => !note.isTrashed)
      .sortBy('sortOrder');
  }, [notebookId], []);

  return {
    notes: notes ?? [],
    isLoading: notes === undefined,
    createNote: (input: CreateNoteInput) => noteService.create(input),
    renameNote: (id: string, title: string) => noteService.rename(id, title),
    updateNote: (id: string, input: UpdateNoteInput) => noteService.update(id, input),
    togglePinned: (id: string, isPinned: boolean) => noteService.togglePinned(id, isPinned),
    toggleFavorite: (id: string, isFavorite: boolean) => noteService.toggleFavorite(id, isFavorite),
    reorderNotes: (orderedIds: string[]) => noteService.reorder(orderedIds),
    duplicateNote: (id: string) => noteService.duplicate(id),
    trashNote: (id: string) => noteService.moveToTrash(id),
    deleteNote: (id: string) => noteService.remove(id),
  };
}

/** Maps notebookId -> active note count, computed in a single query for grid displays. */
export function useNoteCounts() {
  const counts = useLiveQuery(async () => {
    const all = await db.notes.toArray();
    const map = new Map<string, number>();
    for (const note of all) {
      if (note.isTrashed) continue;
      map.set(note.notebookId, (map.get(note.notebookId) ?? 0) + 1);
    }
    return map;
  }, [], new Map<string, number>());

  return counts ?? new Map<string, number>();
}

/** Recently updated notes across all notebooks, for the Dashboard's "Recientes" rail. */
export function useRecentNotes(limit = 8) {
  const notes = useLiveQuery(async () => {
    const all = await db.notes.orderBy('updatedAt').reverse().toArray();
    return all.filter((note) => !note.isTrashed).slice(0, limit);
  }, [limit], []);

  return { notes: notes ?? [], isLoading: notes === undefined };
}
