import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { ChevronRight, MoreHorizontal, PencilLine, Copy, FolderPlus, Trash2 } from 'lucide-react';
import type { Folder } from '@core/domain/entities/Folder';
import { useChildFolders } from '@presentation/hooks/useFolders';
import { folderService } from '@core/infrastructure/container';
import { Glyph } from '@presentation/components/common/Glyph';
import { IconButton } from '@presentation/components/common/IconButton';
import { DropdownMenu } from '@presentation/components/common/DropdownMenu';
import { RenameModal } from '@presentation/components/common/RenameModal';
import { NewFolderModal } from '@presentation/components/dashboard/NewFolderModal';
import { cn } from '@lib/utils/cn';

interface FolderTreeItemProps {
  folder: Folder;
  depth: number;
}

export function FolderTreeItem({ folder, depth }: FolderTreeItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const [isCreatingSubfolder, setIsCreatingSubfolder] = useState(false);
  const { folders: children } = useChildFolders(folder.id);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = location.pathname === `/folders/${folder.id}`;
  const hasChildren = children.length > 0;

  return (
    <div>
      <div
        className={cn(
          'group flex items-center gap-1 rounded-xl py-2 pr-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer',
          isActive
            ? 'bg-prussian-500/12 text-prussian-800 dark:bg-prussian-400/15 dark:text-prussian-200'
            : 'text-ink/65 hover:bg-ink/5 hover:text-ink dark:text-paper/65 dark:hover:bg-paper/8 dark:hover:text-paper',
        )}
        style={{ paddingLeft: `${12 + depth * 16}px` }}
        onClick={() => navigate(`/folders/${folder.id}`)}
      >
        <button
          type="button"
          aria-label={isExpanded ? 'Contraer carpeta' : 'Expandir carpeta'}
          onClick={(event) => {
            event.stopPropagation();
            setIsExpanded((prev) => !prev);
          }}
          className={cn(
            'flex h-4 w-4 shrink-0 items-center justify-center rounded text-ink/30 transition-transform duration-200 ease-glass dark:text-paper/30',
            !hasChildren && 'invisible',
            isExpanded && 'rotate-90',
          )}
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>

        <span className="flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-4 [&>svg]:w-4">
          <Glyph value={folder.icon} emojiClassName="text-[15px]" />
        </span>
        <span className="flex-1 truncate">{folder.name}</span>

        <span className="opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          <DropdownMenu
            items={[
              { key: 'subfolder', label: 'Nueva subcarpeta', icon: <FolderPlus />, onSelect: () => setIsCreatingSubfolder(true) },
              { key: 'rename', label: 'Renombrar', icon: <PencilLine />, onSelect: () => setIsRenaming(true) },
              { key: 'duplicate', label: 'Duplicar', icon: <Copy />, onSelect: () => folderService.duplicate(folder.id) },
              { key: 'delete', label: 'Eliminar', icon: <Trash2 />, danger: true, onSelect: () => folderService.remove(folder.id) },
            ]}
          >
            <IconButton label="Más opciones" size="sm">
              <MoreHorizontal className="h-3.5 w-3.5" />
            </IconButton>
          </DropdownMenu>
        </span>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <Reorder.Group
              as="div"
              axis="y"
              values={children}
              onReorder={(next) => folderService.reorder(next.map((child) => child.id))}
            >
              {children.map((child) => (
                <Reorder.Item key={child.id} value={child} as="div">
                  <FolderTreeItem folder={child} depth={depth + 1} />
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </motion.div>
        )}
      </AnimatePresence>

      <RenameModal
        isOpen={isRenaming}
        title="Renombrar carpeta"
        initialValue={folder.name}
        onClose={() => setIsRenaming(false)}
        onConfirm={(name) => folderService.rename(folder.id, name)}
      />

      <NewFolderModal
        isOpen={isCreatingSubfolder}
        onClose={() => setIsCreatingSubfolder(false)}
        parentId={folder.id}
      />
    </div>
  );
}
