import { db, ROOT_SENTINEL, type NotebookRecord } from '../db/InkSpaceDB';
import type { INotebookRepository } from '@core/domain/repositories/INotebookRepository';
import type {
  Notebook,
  CreateNotebookInput,
  UpdateNotebookInput,
} from '@core/domain/entities/Notebook';
import { generateId } from '@lib/utils/id';
import { DEFAULT_NOTEBOOK_ICON } from '@core/domain/value-objects/IconValue';
import { DEFAULT_ACCENT_COLOR } from '@core/domain/value-objects/Color';
import { defaultCover } from '@core/domain/value-objects/NotebookCover';

function toDomain(record: NotebookRecord): Notebook {
  return {
    ...record,
    folderId: record.folderId === ROOT_SENTINEL ? null : record.folderId,
    cover: record.cover ?? defaultCover(record.color),
  };
}

function toRecord(notebook: Notebook): NotebookRecord {
  return {
    ...notebook,
    folderId: notebook.folderId ?? ROOT_SENTINEL,
  };
}

export class DexieNotebookRepository implements INotebookRepository {
  async getAll(): Promise<Notebook[]> {
    const records = await db.notebooks.orderBy('sortOrder').toArray();
    return records.map(toDomain);
  }

  async getById(id: string): Promise<Notebook | undefined> {
    const record = await db.notebooks.get(id);
    return record ? toDomain(record) : undefined;
  }

  async getByFolder(folderId: string | null): Promise<Notebook[]> {
    const records = await db.notebooks
      .where('folderId')
      .equals(folderId ?? ROOT_SENTINEL)
      .and((record) => !record.isTrashed)
      .sortBy('sortOrder');
    return records.map(toDomain);
  }

  async create(input: CreateNotebookInput): Promise<Notebook> {
    const now = Date.now();
    const siblingCount = await db.notebooks
      .where('folderId')
      .equals(input.folderId ?? ROOT_SENTINEL)
      .count();

    const color = input.color ?? DEFAULT_ACCENT_COLOR;

    const notebook: Notebook = {
      id: generateId(),
      name: input.name.trim() || 'Nuevo cuaderno',
      folderId: input.folderId ?? null,
      icon: input.icon ?? DEFAULT_NOTEBOOK_ICON,
      color,
      cover: input.cover ?? defaultCover(color),
      isPinned: false,
      isTrashed: false,
      sortOrder: siblingCount,
      createdAt: now,
      updatedAt: now,
    };

    await db.notebooks.add(toRecord(notebook));
    return notebook;
  }

  async update(id: string, input: UpdateNotebookInput): Promise<Notebook> {
    const existingRecord = await db.notebooks.get(id);
    if (!existingRecord) {
      throw new Error(`Notebook ${id} not found`);
    }

    const updated: Notebook = {
      ...toDomain(existingRecord),
      ...input,
      updatedAt: Date.now(),
    };

    await db.notebooks.put(toRecord(updated));
    return updated;
  }

  async reorder(orderedIds: string[]): Promise<void> {
    await db.transaction('rw', db.notebooks, async () => {
      await Promise.all(
        orderedIds.map((id, index) => db.notebooks.update(id, { sortOrder: index, updatedAt: Date.now() })),
      );
    });
  }

  async delete(id: string): Promise<void> {
    await db.notebooks.delete(id);
  }
}
