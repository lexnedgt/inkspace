import { useLiveQuery } from 'dexie-react-hooks';
import { useNavigate } from 'react-router-dom';
import { db } from '@core/infrastructure/db/InkSpaceDB';
import { noteService } from '@core/infrastructure/container';
import { NoteGrid } from '@presentation/components/dashboard/NoteGrid';

export function FavoritesPage() {
  const navigate = useNavigate();
  const notes = useLiveQuery(
    () => db.notes.filter((note) => note.isFavorite && !note.isTrashed).sortBy('updatedAt'),
    [],
    [],
  );

  return (
    <NoteGrid
      notes={notes ?? []}
      showActions
      onToggleFavorite={(id, next) => noteService.toggleFavorite(id, next)}
      onOpenNote={(id) => {
        const note = (notes ?? []).find((n) => n.id === id);
        if (note) navigate(`/notebooks/${note.notebookId}/notes/${note.id}`);
      }}
      emptyTitle="Aún no tienes notas favoritas"
      emptyDescription="Marca notas con la estrella para reunirlas todas aquí."
    />
  );
}
