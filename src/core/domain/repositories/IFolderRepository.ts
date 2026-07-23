import type { Folder, CreateFolderInput, UpdateFolderInput } from '../entities/Folder';

/**
 * Contract for persisting Folders. The application layer depends only on
 * this interface, never on the concrete (Dexie) implementation.
 */
export interface IFolderRepository {
  getAll(): Promise<Folder[]>;
  getById(id: string): Promise<Folder | undefined>;
  getChildren(parentId: string | null): Promise<Folder[]>;
  create(input: CreateFolderInput): Promise<Folder>;
  update(id: string, input: UpdateFolderInput): Promise<Folder>;
  /** Persists a new relative order for a set of sibling folders in one transaction. */
  reorder(orderedIds: string[]): Promise<void>;
  delete(id: string): Promise<void>;
}
