import { useLiveQuery } from 'dexie-react-hooks';
import { Trash2, RotateCcw, X } from 'lucide-react';
import { db } from '@core/infrastructure/db/InkSpaceDB';
import { noteService } from '@core/infrastructure/container';
import { useTrashedNotebooks } from '@presentation/hooks/useNotebooks';
import { GlassPanel } from '@presentation/components/common/GlassPanel';
import { IconButton } from '@presentation/components/common/IconButton';
import { Glyph } from '@presentation/components/common/Glyph';
import { EmptyState } from '@presentation/components/common/EmptyState';
import { formatRelativeTime } from '@lib/utils/date';

/** Unified trash view: trashed notebooks and trashed notes, each restorable or permanently removable. */
export function TrashPage() {
  const { notebooks, restoreNotebook, deleteNotebook } = useTrashedNotebooks();
  const trashedNotes = useLiveQuery(
    () => db.notes.filter((note) => note.isTrashed).sortBy('updatedAt'),
    [],
    [],
  );

  const isEmpty = notebooks.length === 0 && (trashedNotes ?? []).length === 0;

  if (isEmpty) {
    return (
      <EmptyState
        icon={<Trash2 className="h-6 w-6" />}
        title="La papelera está vacía"
        description="Los cuadernos y notas que elimines aparecerán aquí durante un tiempo antes de borrarse para siempre."
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {notebooks.length > 0 && (
        <section>
          <h2 className="mb-3 px-0.5 font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50">
            Cuadernos
          </h2>
          <div className="flex flex-col gap-2">
            {notebooks.map((notebook) => (
              <GlassPanel
                key={notebook.id}
                intensity="subtle"
                rounded="xl"
                className="flex items-center gap-3 px-4 py-3"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink/5 text-ink/60 [&>svg]:h-4 [&>svg]:w-4 dark:bg-paper/10 dark:text-paper/60">
                  <Glyph value={notebook.icon} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink dark:text-paper">{notebook.name}</p>
                  <p className="text-xs text-ink/40 dark:text-paper/40">
                    Eliminado {formatRelativeTime(notebook.updatedAt)}
                  </p>
                </div>
                <IconButton label="Restaurar" size="sm" onClick={() => restoreNotebook(notebook.id)}>
                  <RotateCcw className="h-3.5 w-3.5" />
                </IconButton>
                <IconButton label="Eliminar definitivamente" size="sm" onClick={() => deleteNotebook(notebook.id)}>
                  <X className="h-3.5 w-3.5" />
                </IconButton>
              </GlassPanel>
            ))}
          </div>
        </section>
      )}

      {(trashedNotes ?? []).length > 0 && (
        <section>
          <h2 className="mb-3 px-0.5 font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50">
            Notas
          </h2>
          <div className="flex flex-col gap-2">
            {(trashedNotes ?? []).map((note) => (
              <GlassPanel
                key={note.id}
                intensity="subtle"
                rounded="xl"
                className="flex items-center gap-3 px-4 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink dark:text-paper">{note.title}</p>
                  <p className="text-xs text-ink/40 dark:text-paper/40">
                    Eliminada {formatRelativeTime(note.updatedAt)}
                  </p>
                </div>
                <IconButton
                  label="Restaurar"
                  size="sm"
                  onClick={() => noteService.restoreFromTrash(note.id)}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </IconButton>
                <IconButton
                  label="Eliminar definitivamente"
                  size="sm"
                  onClick={() => noteService.remove(note.id)}
                >
                  <X className="h-3.5 w-3.5" />
                </IconButton>
              </GlassPanel>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
