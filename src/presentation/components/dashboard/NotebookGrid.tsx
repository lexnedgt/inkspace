import { useState } from 'react';
import { AnimatePresence, Reorder } from 'framer-motion';
import { BookPlus } from 'lucide-react';
import type { Notebook } from '@core/domain/entities/Notebook';
import { NotebookCard } from './NotebookCard';
import { RenameModal } from '@presentation/components/common/RenameModal';
import { CoverPickerModal } from './CoverPickerModal';
import { EmptyState } from '@presentation/components/common/EmptyState';
import { Button } from '@presentation/components/common/Button';
import { useNoteCounts } from '@presentation/hooks/useNotes';
import { notebookService } from '@core/infrastructure/container';

interface NotebookGridProps {
  notebooks: Notebook[];
  onCreateNotebook: () => void;
  /** When true, the grid is a fixed set (e.g. one folder) and can be drag-reordered. */
  reorderable?: boolean;
}

export function NotebookGrid({ notebooks, onCreateNotebook, reorderable = true }: NotebookGridProps) {
  const noteCounts = useNoteCounts();
  const [orderedNotebooks, setOrderedNotebooks] = useState(notebooks);
  const [syncedIds, setSyncedIds] = useState(() => notebooks.map((n) => n.id).join(','));
  const [renaming, setRenaming] = useState<Notebook | null>(null);
  const [editingCover, setEditingCover] = useState<Notebook | null>(null);

  // If the underlying set of notebooks changes (created/trashed elsewhere,
  // or a different folder is being viewed), resync the local drag order.
  // Comparing a joined-id key and updating state during render is the
  // standard React pattern for "reset local state when props change".
  const currentIds = notebooks.map((n) => n.id).join(',');
  if (currentIds !== syncedIds) {
    setSyncedIds(currentIds);
    setOrderedNotebooks(notebooks);
  }

  if (notebooks.length === 0) {
    return (
      <EmptyState
        icon={<BookPlus className="h-6 w-6" />}
        title="Todavía no hay cuadernos"
        description="Crea tu primer cuaderno para empezar a organizar tus notas."
        action={<Button onClick={onCreateNotebook}>Crear cuaderno</Button>}
      />
    );
  }

  const content = (notebook: Notebook) => (
    <NotebookCard
      notebook={notebook}
      noteCount={noteCounts.get(notebook.id) ?? 0}
      onTogglePinned={() => notebookService.togglePinned(notebook.id, !notebook.isPinned)}
      onRename={() => setRenaming(notebook)}
      onDuplicate={() => notebookService.duplicate(notebook.id)}
      onEditCover={() => setEditingCover(notebook)}
      onTrash={() => notebookService.moveToTrash(notebook.id)}
    />
  );

  return (
    <>
      {reorderable ? (
        <Reorder.Group
          axis="y"
          values={orderedNotebooks}
          onReorder={(next) => {
            setOrderedNotebooks(next);
            notebookService.reorder(next.map((n) => n.id));
          }}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence>
            {orderedNotebooks.map((notebook) => (
              <Reorder.Item key={notebook.id} value={notebook} className="list-none">
                {content(notebook)}
              </Reorder.Item>
            ))}
          </AnimatePresence>
        </Reorder.Group>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>{notebooks.map((notebook) => content(notebook))}</AnimatePresence>
        </div>
      )}

      <RenameModal
        isOpen={!!renaming}
        title="Renombrar cuaderno"
        initialValue={renaming?.name ?? ''}
        onClose={() => setRenaming(null)}
        onConfirm={(name) => renaming && notebookService.rename(renaming.id, name)}
      />

      {editingCover && (
        <CoverPickerModal
          isOpen={!!editingCover}
          cover={editingCover.cover}
          onClose={() => setEditingCover(null)}
          onConfirm={(cover) => notebookService.updateCover(editingCover.id, cover)}
        />
      )}
    </>
  );
}
