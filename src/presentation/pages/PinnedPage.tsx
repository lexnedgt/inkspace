import { Pin } from 'lucide-react';
import { NotebookGrid } from '@presentation/components/dashboard/NotebookGrid';
import { usePinnedNotebooks } from '@presentation/hooks/useNotebooks';
import { EmptyState } from '@presentation/components/common/EmptyState';

export function PinnedPage() {
  const { notebooks, isLoading } = usePinnedNotebooks();

  if (isLoading) return null;

  if (notebooks.length === 0) {
    return (
      <EmptyState
        icon={<Pin className="h-6 w-6" />}
        title="No tienes cuadernos fijados"
        description="Fija tus cuadernos más usados desde el panel para encontrarlos aquí al instante."
      />
    );
  }

  return <NotebookGrid notebooks={notebooks} onCreateNotebook={() => undefined} />;
}
