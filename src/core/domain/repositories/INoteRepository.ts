import type { Note, CreateNoteInput, UpdateNoteInput } from '../entities/Note';

export interface INoteRepository {
  getAll(): Promise<Note[]>;
  getById(id: string): Promise<Note | undefined>;
  getByNotebook(notebookId: string): Promise<Note[]>;
  create(input: CreateNoteInput): Promise<Note>;
  update(id: string, input: UpdateNoteInput): Promise<Note>;
  reorder(orderedIds: string[]): Promise<void>;
  delete(id: string): Promise<void>;
}
