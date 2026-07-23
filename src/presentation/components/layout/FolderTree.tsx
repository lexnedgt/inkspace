import { Reorder } from 'framer-motion';
import { useChildFolders } from '@presentation/hooks/useFolders';
import { folderService } from '@core/infrastructure/container';
import { FolderTreeItem } from './FolderTreeItem';

/** Renders the root of the Folder hierarchy inside the Sidebar, drag-reorderable. */
export function FolderTree() {
  const { folders: rootFolders, isLoading } = useChildFolders(null);

  if (isLoading) {
    return <div className="px-3 py-2 text-sm text-ink/40 dark:text-paper/40">Cargando…</div>;
  }

  if (rootFolders.length === 0) {
    return (
      <p className="px-3 py-2 text-xs text-ink/40 dark:text-paper/40">
        Aún no tienes carpetas.
      </p>
    );
  }

  return (
    <Reorder.Group
      as="div"
      axis="y"
      values={rootFolders}
      onReorder={(next) => folderService.reorder(next.map((folder) => folder.id))}
      className="flex flex-col gap-0.5"
    >
      {rootFolders.map((folder) => (
        <Reorder.Item key={folder.id} value={folder} as="div">
          <FolderTreeItem folder={folder} depth={0} />
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
}
