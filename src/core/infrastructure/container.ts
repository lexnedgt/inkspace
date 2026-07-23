import { DexieFolderRepository } from './repositories/DexieFolderRepository';
import { DexieNotebookRepository } from './repositories/DexieNotebookRepository';
import { DexieNoteRepository } from './repositories/DexieNoteRepository';
import { FolderService } from '@core/application/services/FolderService';
import { NotebookService } from '@core/application/services/NotebookService';
import { NoteService } from '@core/application/services/NoteService';

/**
 * Minimal composition root. Wires infrastructure implementations into
 * application services once, so the rest of the app depends only on the
 * services below rather than on Dexie directly.
 *
 * If InkSpace ever needs a different persistence backend, only this file
 * and the `infrastructure/repositories` folder need to change.
 */
const folderRepository = new DexieFolderRepository();
const notebookRepository = new DexieNotebookRepository();
const noteRepository = new DexieNoteRepository();

export const folderService = new FolderService(folderRepository);
export const notebookService = new NotebookService(notebookRepository);
export const noteService = new NoteService(noteRepository);
