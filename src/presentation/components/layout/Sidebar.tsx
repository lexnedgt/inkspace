import { motion } from 'framer-motion';
import { LayoutGrid, Pin, Star, Trash2, Plus, FolderPlus, Feather } from 'lucide-react';
import { GlassPanel } from '@presentation/components/common/GlassPanel';
import { IconButton } from '@presentation/components/common/IconButton';
import { SidebarItem } from './SidebarItem';
import { FolderTree } from './FolderTree';
import { useUI } from '@presentation/hooks/useUI';
import { usePinnedNotebooks } from '@presentation/hooks/useNotebooks';

interface SidebarProps {
  onNewNotebook: () => void;
  onNewFolder: () => void;
}

/**
 * Persistent navigation surface. On desktop it sits fixed at the left as a
 * glass column; on mobile/tablet it becomes an overlay drawer (see
 * MainLayout for the responsive wiring).
 */
export function Sidebar({ onNewNotebook, onNewFolder }: SidebarProps) {
  const { isSidebarOpen } = useUI();
  const { notebooks: pinnedNotebooks } = usePinnedNotebooks();

  return (
    <motion.aside
      initial={false}
      animate={{ width: isSidebarOpen ? 272 : 0, opacity: isSidebarOpen ? 1 : 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-30 h-full shrink-0 overflow-hidden md:static"
    >
      <GlassPanel
        intensity="regular"
        rounded="lg"
        className="flex h-full w-[272px] flex-col gap-4 overflow-y-auto p-4"
      >
        <div className="flex items-center gap-2 px-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-prussian-700 text-paper shadow-soft dark:bg-prussian-500">
            <Feather className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-ink dark:text-paper">
            InkSpace
          </span>
        </div>

        <nav className="flex flex-col gap-0.5">
          <SidebarItem to="/" end icon={<LayoutGrid />} label="Panel" />
          <SidebarItem to="/pinned" icon={<Pin />} label="Fijados" count={pinnedNotebooks.length} />
          <SidebarItem to="/favorites" icon={<Star />} label="Favoritos" />
          <SidebarItem to="/trash" icon={<Trash2 />} label="Papelera" />
        </nav>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink/40 dark:text-paper/40">
              Carpetas
            </span>
            <IconButton label="Nueva carpeta" size="sm" onClick={onNewFolder}>
              <FolderPlus className="h-4 w-4" />
            </IconButton>
          </div>
          <FolderTree />
        </div>

        <div className="mt-auto pt-2">
          <button
            type="button"
            onClick={onNewNotebook}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-prussian-700 px-4 py-2.5 text-sm font-medium text-paper shadow-soft transition-[background-color,transform] duration-150 hover:bg-prussian-800 active:scale-[0.98] dark:bg-prussian-500 dark:text-ink dark:hover:bg-prussian-400"
          >
            <Plus className="h-4 w-4" />
            Nuevo cuaderno
          </button>
        </div>
      </GlassPanel>
    </motion.aside>
  );
}
