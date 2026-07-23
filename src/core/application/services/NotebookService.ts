import type { INotebookRepository } from '@core/domain/repositories/INotebookRepository';
import type {
  Notebook,
  CreateNotebookInput,
  UpdateNotebookInput,
} from '@core/domain/entities/Notebook';
import type { NotebookCover } from '@core/domain/value-objects/NotebookCover';

export class NotebookService {
  constructor(private readonly repository: INotebookRepository) {}

  listAll(): Promise<Notebook[]> {
    return this.repository.getAll();
  }

  listByFolder(folderId: string | null): Promise<Notebook[]> {
    return this.repository.getByFolder(folderId);
  }

  create(input: CreateNotebookInput): Promise<Notebook> {
    if (!input.name || !input.name.trim()) {
      throw new Error('El nombre del cuaderno no puede estar vacío.');
    }
    return this.repository.create(input);
  }

  rename(id: string, name: string): Promise<Notebook> {
    if (!name.trim()) {
      throw new Error('El nombre del cuaderno no puede estar vacío.');
    }
    return this.repository.update(id, { name });
  }

  togglePinned(id: string, isPinned: boolean): Promise<Notebook> {
    return this.repository.update(id, { isPinned });
  }

  updateCover(id: string, cover: NotebookCover): Promise<Notebook> {
    return this.repository.update(id, { cover });
  }

  moveToTrash(id: string): Promise<Notebook> {
    return this.repository.update(id, { isTrashed: true });
  }

  restoreFromTrash(id: string): Promise<Notebook> {
    return this.repository.update(id, { isTrashed: false });
  }

  update(id: string, input: UpdateNotebookInput): Promise<Notebook> {
    return this.repository.update(id, input);
  }

  reorder(orderedIds: string[]): Promise<void> {
    return this.repository.reorder(orderedIds);
  }

  async duplicate(id: string): Promise<Notebook> {
    const original = await this.repository.getById(id);
    if (!original) {
      throw new Error(`Notebook ${id} not found`);
    }
    return this.repository.create({
      name: `${original.name} copia`,
      folderId: original.folderId,
      icon: original.icon,
      color: original.color,
      cover: original.cover,
    });
  }

  async remove(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
