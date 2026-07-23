import type { INoteRepository } from '@core/domain/repositories/INoteRepository';
import type { Note, CreateNoteInput, UpdateNoteInput } from '@core/domain/entities/Note';

export class NoteService {
  constructor(private readonly repository: INoteRepository) {}

  listByNotebook(notebookId: string): Promise<Note[]> {
    return this.repository.getByNotebook(notebookId);
  }

  create(input: CreateNoteInput): Promise<Note> {
    return this.repository.create(input);
  }

  rename(id: string, title: string): Promise<Note> {
    return this.repository.update(id, { title });
  }

  togglePinned(id: string, isPinned: boolean): Promise<Note> {
    return this.repository.update(id, { isPinned });
  }

  toggleFavorite(id: string, isFavorite: boolean): Promise<Note> {
    return this.repository.update(id, { isFavorite });
  }

  moveToTrash(id: string): Promise<Note> {
    return this.repository.update(id, { isTrashed: true });
  }

  restoreFromTrash(id: string): Promise<Note> {
    return this.repository.update(id, { isTrashed: false });
  }

  update(id: string, input: UpdateNoteInput): Promise<Note> {
    return this.repository.update(id, input);
  }

  reorder(orderedIds: string[]): Promise<void> {
    return this.repository.reorder(orderedIds);
  }

  async duplicate(id: string): Promise<Note> {
    const original = await this.repository.getById(id);
    if (!original) {
      throw new Error(`Note ${id} not found`);
    }
    return this.repository.create({
      notebookId: original.notebookId,
      title: `${original.title} copia`,
      kind: original.kind,
      color: original.color,
      content: original.content,
    });
  }

  async remove(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
