import { db, ROOT_SENTINEL, type FolderRecord } from '../db/InkSpaceDB';
import type { IFolderRepository } from '@core/domain/repositories/IFolderRepository';
import type { Folder, CreateFolderInput, UpdateFolderInput } from '@core/domain/entities/Folder';
import { generateId } from '@lib/utils/id';
import { DEFAULT_FOLDER_ICON } from '@core/domain/value-objects/IconValue';
import { DEFAULT_ACCENT_COLOR } from '@core/domain/value-objects/Color';

function toDomain(record: FolderRecord): Folder {
  return {
    ...record,
    parentId: record.parentId === ROOT_SENTINEL ? null : record.parentId,
  };
}

function toRecord(folder: Folder): FolderRecord {
  return {
    ...folder,
    parentId: folder.parentId ?? ROOT_SENTINEL,
  };
}

export class DexieFolderRepository implements IFolderRepository {
  async getAll(): Promise<Folder[]> {
    const records = await db.folders.orderBy('sortOrder').toArray();
    return records.map(toDomain);
  }

  async getById(id: string): Promise<Folder | undefined> {
    const record = await db.folders.get(id);
    return record ? toDomain(record) : undefined;
  }

  async getChildren(parentId: string | null): Promise<Folder[]> {
    const records = await db.folders
      .where('parentId')
      .equals(parentId ?? ROOT_SENTINEL)
      .sortBy('sortOrder');
    return records.map(toDomain);
  }

  async create(input: CreateFolderInput): Promise<Folder> {
    const now = Date.now();
    const siblingCount = await db.folders
      .where('parentId')
      .equals(input.parentId ?? ROOT_SENTINEL)
      .count();

    const folder: Folder = {
      id: generateId(),
      name: input.name.trim() || 'Nueva carpeta',
      parentId: input.parentId ?? null,
      icon: input.icon ?? DEFAULT_FOLDER_ICON,
      color: input.color ?? DEFAULT_ACCENT_COLOR,
      sortOrder: siblingCount,
      createdAt: now,
      updatedAt: now,
    };

    await db.folders.add(toRecord(folder));
    return folder;
  }

  async update(id: string, input: UpdateFolderInput): Promise<Folder> {
    const existingRecord = await db.folders.get(id);
    if (!existingRecord) {
      throw new Error(`Folder ${id} not found`);
    }

    const updated: Folder = {
      ...toDomain(existingRecord),
      ...input,
      updatedAt: Date.now(),
    };

    await db.folders.put(toRecord(updated));
    return updated;
  }

  async delete(id: string): Promise<void> {
    await db.folders.delete(id);
  }

  async reorder(orderedIds: string[]): Promise<void> {
    await db.transaction('rw', db.folders, async () => {
      await Promise.all(
        orderedIds.map((id, index) => db.folders.update(id, { sortOrder: index, updatedAt: Date.now() })),
      );
    });
  }
}
