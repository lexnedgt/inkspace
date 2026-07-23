import { useState } from 'react';
import { AnimatePresence, Reorder } from 'framer-motion';
import { FileText } from 'lucide-react';
import type { Note } from '@core/domain/entities/Note';
import { NoteCard } from './NoteCard';
import { RenameModal } from '@presentation/components/common/RenameModal';
import { EmptyState } from '@presentation/components/common/EmptyState';
import { noteService } from '@core/infrastructure/container';

interface NoteGridProps {
  notes: Note[];
  onToggleFavorite?: (id: string, next: boolean) => void;
  onOpenNote?: (id: string) => void;
  reorderable?: boolean;
  showActions?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function NoteGrid({
  notes,
  onToggleFavorite,
  onOpenNote,
  reorderable = false,
  showActions = false,
  emptyTitle = 'Todavía no hay notas',
  emptyDescription = 'Las notas que crees aparecerán aquí.',
}: NoteGridProps) {
  const [orderedNotes, setOrderedNotes] = useState(notes);
  const [syncedIds, setSyncedIds] = useState(() => notes.map((n) => n.id).join(','));
  const [renaming, setRenaming] = useState<Note | null>(null);

  const currentIds = notes.map((n) => n.id).join(',');
  if (currentIds !== syncedIds) {
    setSyncedIds(currentIds);
    setOrderedNotes(notes);
  }

  if (notes.length === 0) {
    return <EmptyState icon={<FileText className="h-6 w-6" />} title={emptyTitle} description={emptyDescription} />;
  }

  const card = (note: Note) => (
    <NoteCard
      note={note}
      onOpen={() => onOpenNote?.(note.id)}
      onToggleFavorite={onToggleFavorite ? () => onToggleFavorite(note.id, !note.isFavorite) : undefined}
      onRename={showActions ? () => setRenaming(note) : undefined}
      onDuplicate={showActions ? () => noteService.duplicate(note.id) : undefined}
      onTrash={showActions ? () => noteService.moveToTrash(note.id) : undefined}
    />
  );

  return (
    <>
      {reorderable ? (
        <Reorder.Group
          axis="y"
          values={orderedNotes}
          onReorder={(next) => {
            setOrderedNotes(next);
            noteService.reorder(next.map((n) => n.id));
          }}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence>
            {orderedNotes.map((note) => (
              <Reorder.Item key={note.id} value={note} className="list-none">
                {card(note)}
              </Reorder.Item>
            ))}
          </AnimatePresence>
        </Reorder.Group>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>{notes.map((note) => card(note))}</AnimatePresence>
        </div>
      )}

      <RenameModal
        isOpen={!!renaming}
        title="Renombrar nota"
        initialValue={renaming?.title ?? ''}
        onClose={() => setRenaming(null)}
        onConfirm={(title) => renaming && noteService.rename(renaming.id, title)}
      />
    </>
  );
}
