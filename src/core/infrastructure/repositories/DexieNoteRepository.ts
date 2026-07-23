import { db } from '../db/InkSpaceDB';
import type { INoteRepository } from '@core/domain/repositories/INoteRepository';
import type { Note, CreateNoteInput, UpdateNoteInput } from '@core/domain/entities/Note';
import { generateId } from '@lib/utils/id';
import { DEFAULT_ACCENT_COLOR } from '@core/domain/value-objects/Color';
import { emptyTextContent, emptyDrawingContent } from '@core/domain/value-objects/NoteContent';

/**
 * Defensively backfills `content` for notes that predate strict content
 * typing (e.g. created during earlier development) so the editor never
 * receives `null`/`undefined` where a NoteContent object is expected.
 */
function normalize(note: Note): Note {
  if (note.content && typeof note.content === 'object' && 'kind' in note.content) {
    return note;
  }
  return { ...note, content: note.kind === 'drawing' ? emptyDrawingContent() : emptyTextContent() };
}

export class DexieNoteRepository implements INoteRepository {
  async getAll(): Promise<Note[]> {
    return (await db.notes.orderBy('sortOrder').toArray()).map(normalize);
  }

  async getById(id: string): Promise<Note | undefined> {
    const note = await db.notes.get(id);
    return note ? normalize(note) : undefined;
  }

  async getByNotebook(notebookId: string): Promise<Note[]> {
    const notes = await db.notes
      .where('notebookId')
      .equals(notebookId)
      .and((note) => !note.isTrashed)
      .sortBy('sortOrder');
    return notes.map(normalize);
  }

  async create(input: CreateNoteInput): Promise<Note> {
    const now = Date.now();
    const siblingCount = await db.notes.where('notebookId').equals(input.notebookId).count();
    const kind = input.kind ?? 'text';

    const note: Note = {
      id: generateId(),
      notebookId: input.notebookId,
      title: input.title?.trim() || 'Nota sin título',
      preview: '',
      kind,
      color: input.color ?? DEFAULT_ACCENT_COLOR,
      isPinned: false,
      isTrashed: false,
      isFavorite: false,
      sortOrder: siblingCount,
      content: input.content ?? (kind === 'drawing' ? emptyDrawingContent() : emptyTextContent()),
      createdAt: now,
      updatedAt: now,
    };

    await db.notes.add(note);
    return note;
  }

  async update(id: string, input: UpdateNoteInput): Promise<Note> {
    const existing = await db.notes.get(id);
    if (!existing) {
      throw new Error(`Note ${id} not found`);
    }

    const updated: Note = {
      ...normalize(existing),
      ...input,
      updatedAt: Date.now(),
    };

    await db.notes.put(updated);
    return updated;
  }

  async reorder(orderedIds: string[]): Promise<void> {
    await db.transaction('rw', db.notes, async () => {
      await Promise.all(
        orderedIds.map((id, index) => db.notes.update(id, { sortOrder: index, updatedAt: Date.now() })),
      );
    });
  }

  async delete(id: string): Promise<void> {
    await db.notes.delete(id);
  }
}
