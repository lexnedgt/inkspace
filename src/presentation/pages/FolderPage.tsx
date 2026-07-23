import { useParams, Navigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@core/infrastructure/db/InkSpaceDB';
import { useNotebooks } from '@presentation/hooks/useNotebooks';
import { useChildFolders } from '@presentation/hooks/useFolders';
import { NotebookGrid } from '@presentation/components/dashboard/NotebookGrid';
import { Glyph } from '@presentation/components/common/Glyph';
import { ACCENT_COLOR_STYLES } from '@lib/constants/colors';
import { cn } from '@lib/utils/cn';

/** Shows the notebooks that live directly inside a given folder. */
export function FolderPage() {
  const { folderId } = useParams<{ folderId: string }>();
  const folder = useLiveQuery(() => (folderId ? db.folders.get(folderId) : undefined), [folderId]);
  const { notebooks } = useNotebooks(folderId ?? null);
  const { folders: subfolders } = useChildFolders(folderId ?? null);

  if (folder === undefined) return null;
  if (!folder) return <Navigate to="/" replace />;

  const styles = ACCENT_COLOR_STYLES[folder.color];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl [&>svg]:h-5 [&>svg]:w-5',
            styles.bg,
            styles.text,
          )}
        >
          <Glyph value={folder.icon} />
        </span>
        <h1 className="font-display text-xl font-medium text-ink dark:text-paper">{folder.name}</h1>
      </div>

      {subfolders.length > 0 && (
        <p className="text-xs text-ink/40 dark:text-paper/40">
          {subfolders.length} {subfolders.length === 1 ? 'subcarpeta' : 'subcarpetas'} visibles en la barra lateral.
        </p>
      )}

      <NotebookGrid notebooks={notebooks} onCreateNotebook={() => undefined} />
    </div>
  );
}
