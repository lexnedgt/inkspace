import { useState } from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { FileText, PenTool, ImageIcon, ArrowLeft } from 'lucide-react';
import { db } from '@core/infrastructure/db/InkSpaceDB';
import { notebookService } from '@core/infrastructure/container';
import { useNotes } from '@presentation/hooks/useNotes';
import { NoteGrid } from '@presentation/components/dashboard/NoteGrid';
import { CoverPickerModal } from '@presentation/components/dashboard/CoverPickerModal';
import { NotebookCoverBanner } from '@presentation/components/dashboard/NotebookCoverBanner';
import { Glyph } from '@presentation/components/common/Glyph';
import { Button } from '@presentation/components/common/Button';
import { IconButton } from '@presentation/components/common/IconButton';
import { ACCENT_COLOR_STYLES } from '@lib/constants/colors';
import { cn } from '@lib/utils/cn';

/**
 * Notebook detail view. Lists its notes as a reorderable grid; each note
 * opens the real editor (TipTap for text, Fabric.js canvas for drawings).
 */
export function NotebookPage() {
  const { notebookId } = useParams<{ notebookId: string }>();
  const navigate = useNavigate();
  const notebook = useLiveQuery(() => (notebookId ? db.notebooks.get(notebookId) : undefined), [notebookId]);
  const { notes, createNote, toggleFavorite } = useNotes(notebookId);
  const [isCoverModalOpen, setCoverModalOpen] = useState(false);

  if (notebook === undefined) return null;
  if (!notebook) return <Navigate to="/" replace />;

  const styles = ACCENT_COLOR_STYLES[notebook.color];

  return (
    <div className="flex flex-col gap-6">
      <div className="overflow-hidden rounded-xl2 shadow-soft">
        <NotebookCoverBanner cover={notebook.cover} className="flex h-28 items-end p-4">
          <IconButton
            label="Editar portada"
            size="sm"
            className="absolute right-3 top-3 bg-white/70 dark:bg-ink/50"
            onClick={() => setCoverModalOpen(true)}
          >
            <ImageIcon className="h-4 w-4" />
          </IconButton>
        </NotebookCoverBanner>

        <div className="flex items-center gap-3 bg-paper-soft/70 px-4 py-3 dark:bg-ink-soft/60">
          <IconButton label="Volver" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </IconButton>
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl [&>svg]:h-5 [&>svg]:w-5',
              styles.bg,
              styles.text,
            )}
          >
            <Glyph value={notebook.icon} />
          </span>
          <h1 className="font-display text-xl font-medium text-ink dark:text-paper">{notebook.name}</h1>

          <div className="ml-auto flex items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={async () => {
                const note = await createNote({ notebookId: notebook.id, kind: 'drawing' });
                navigate(`/notebooks/${notebook.id}/notes/${note.id}`);
              }}
            >
              <PenTool className="h-4 w-4" />
              Nuevo dibujo
            </Button>
            <Button
              size="sm"
              onClick={async () => {
                const note = await createNote({ notebookId: notebook.id, kind: 'text' });
                navigate(`/notebooks/${notebook.id}/notes/${note.id}`);
              }}
            >
              <FileText className="h-4 w-4" />
              Nueva nota
            </Button>
          </div>
        </div>
      </div>

      <NoteGrid
        notes={notes}
        reorderable
        showActions
        onToggleFavorite={(id, next) => toggleFavorite(id, next)}
        onOpenNote={(id) => navigate(`/notebooks/${notebook.id}/notes/${id}`)}
      />

      <CoverPickerModal
        isOpen={isCoverModalOpen}
        cover={notebook.cover}
        onClose={() => setCoverModalOpen(false)}
        onConfirm={(cover) => notebookService.updateCover(notebook.id, cover)}
      />
    </div>
  );
}
