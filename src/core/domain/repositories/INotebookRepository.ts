import type { Notebook, CreateNotebookInput, UpdateNotebookInput } from '../entities/Notebook';

export interface INotebookRepository {
  getAll(): Promise<Notebook[]>;
  getById(id: string): Promise<Notebook | undefined>;
  getByFolder(folderId: string | null): Promise<Notebook[]>;
  create(input: CreateNotebookInput): Promise<Notebook>;
  update(id: string, input: UpdateNotebookInput): Promise<Notebook>;
  reorder(orderedIds: string[]): Promise<void>;
  delete(id: string): Promise<void>;
}
