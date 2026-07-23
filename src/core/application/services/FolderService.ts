import type { IFolderRepository } from '@core/domain/repositories/IFolderRepository';
import type { Folder, CreateFolderInput, UpdateFolderInput } from '@core/domain/entities/Folder';

/**
 * Business rules around Folders. Currently a thin orchestration layer over
 * the repository, but this is where cross-entity rules (e.g. cascading
 * deletes, name validation, depth limits) belong as the app grows.
 */
export class FolderService {
  constructor(private readonly repository: IFolderRepository) {}

  listAll(): Promise<Folder[]> {
    return this.repository.getAll();
  }

  listChildren(parentId: string | null): Promise<Folder[]> {
    return this.repository.getChildren(parentId);
  }

  create(input: CreateFolderInput): Promise<Folder> {
    if (!input.name || !input.name.trim()) {
      throw new Error('El nombre de la carpeta no puede estar vacío.');
    }
    return this.repository.create(input);
  }

  rename(id: string, name: string): Promise<Folder> {
    if (!name.trim()) {
      throw new Error('El nombre de la carpeta no puede estar vacío.');
    }
    return this.repository.update(id, { name });
  }

  update(id: string, input: UpdateFolderInput): Promise<Folder> {
    return this.repository.update(id, input);
  }

  reorder(orderedIds: string[]): Promise<void> {
    return this.repository.reorder(orderedIds);
  }

  async duplicate(id: string): Promise<Folder> {
    const original = await this.repository.getById(id);
    if (!original) {
      throw new Error(`Folder ${id} not found`);
    }
    return this.repository.create({
      name: `${original.name} copia`,
      parentId: original.parentId,
      icon: original.icon,
      color: original.color,
    });
  }

  async remove(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
