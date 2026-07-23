import { useMemo, useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { NotebookGrid } from './NotebookGrid';
import { NoteGrid } from './NoteGrid';
import { NewNotebookModal } from './NewNotebookModal';
import { useNotebooks } from '@presentation/hooks/useNotebooks';
import { useRecentNotes } from '@presentation/hooks/useNotes';
import { noteService } from '@core/infrastructure/container';

interface LayoutContext {
  searchValue: string;
}

/** The "/" route: recent notes rail + full notebook grid, with client-side search filtering. */
export function Dashboard() {
  const { searchValue } = useOutletContext<LayoutContext>();
  const navigate = useNavigate();
  const { notebooks } = useNotebooks('all');
  const { notes: recentNotes } = useRecentNotes(8);
  const [isNotebookModalOpen, setNotebookModalOpen] = useState(false);

  const filteredNotebooks = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    if (!query) return notebooks;
    return notebooks.filter((notebook) => notebook.name.toLowerCase().includes(query));
  }, [notebooks, searchValue]);

  return (
    <div className="flex flex-col gap-8 pb-8">
      {recentNotes.length > 0 && !searchValue && (
        <section>
          <div className="mb-3 flex items-center gap-2 px-0.5">
            <Sparkles className="h-4 w-4 text-gold-500" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50">
              Recientes
            </h2>
          </div>
          <NoteGrid
            notes={recentNotes}
            onToggleFavorite={(id, next) => noteService.toggleFavorite(id, next)}
            onOpenNote={(id) => {
              const note = recentNotes.find((n) => n.id === id);
              if (note) navigate(`/notebooks/${note.notebookId}/notes/${note.id}`);
            }}
          />
        </section>
      )}

      <section>
        <div className="mb-3 flex items-center justify-between px-0.5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50">
            Cuadernos
          </h2>
        </div>
        <NotebookGrid notebooks={filteredNotebooks} onCreateNotebook={() => setNotebookModalOpen(true)} />
      </section>

      <NewNotebookModal isOpen={isNotebookModalOpen} onClose={() => setNotebookModalOpen(false)} />
    </div>
  );
}
