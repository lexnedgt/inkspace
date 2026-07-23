import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { AmbientBackdrop } from './AmbientBackdrop';
import { NewNotebookModal } from '@presentation/components/dashboard/NewNotebookModal';
import { NewFolderModal } from '@presentation/components/dashboard/NewFolderModal';
import { useUI } from '@presentation/hooks/useUI';
import { useIsMobile } from '@presentation/hooks/useMediaQuery';
import { cn } from '@lib/utils/cn';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Panel',
  '/pinned': 'Fijados',
  '/favorites': 'Favoritos',
  '/trash': 'Papelera',
  '/settings': 'Ajustes',
};

function resolveTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (pathname.startsWith('/notebooks/')) return 'Cuaderno';
  if (pathname.startsWith('/folders/')) return 'Carpeta';
  return 'InkSpace';
}

const NOTE_EDITOR_PATH = /^\/notebooks\/[^/]+\/notes\/[^/]+$/;

/**
 * The application shell: ambient backdrop + sidebar + topbar + routed page
 * content. Owns the "New notebook" / "New folder" modal state since both
 * are triggered from either the Sidebar or the Dashboard. The note editor
 * route renders "immersively" (no Sidebar/TopBar chrome) since
 * `NoteEditorPage` supplies its own back button, title field and toolbar —
 * mirroring Goodnotes/Apple Notes' full-bleed editing surface.
 */
export function MainLayout() {
  const location = useLocation();
  const { isSidebarOpen, setSidebarOpen } = useUI();
  const isMobile = useIsMobile();
  const isImmersive = NOTE_EDITOR_PATH.test(location.pathname);

  const [isNotebookModalOpen, setNotebookModalOpen] = useState(false);
  const [isFolderModalOpen, setFolderModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const activeFolderId = location.pathname.startsWith('/folders/')
    ? location.pathname.split('/')[2] ?? null
    : null;

  return (
    <div className="relative flex h-full w-full">
      <AmbientBackdrop />

      {!isImmersive && isMobile && isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-ink/30 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {!isImmersive && (
        <div className={cn(isMobile && 'fixed inset-y-0 left-0 z-30')}>
          <Sidebar
            onNewNotebook={() => setNotebookModalOpen(true)}
            onNewFolder={() => setFolderModalOpen(true)}
          />
        </div>
      )}

      <div className="flex h-full min-w-0 flex-1 flex-col gap-4 p-4">
        {!isImmersive && (
          <TopBar
            title={resolveTitle(location.pathname)}
            searchValue={searchValue}
            onSearchChange={setSearchValue}
          />
        )}

        <main className="min-h-0 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <Outlet context={{ searchValue } satisfies { searchValue: string }} />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <NewNotebookModal
        isOpen={isNotebookModalOpen}
        onClose={() => setNotebookModalOpen(false)}
        folderId={activeFolderId}
      />
      <NewFolderModal isOpen={isFolderModalOpen} onClose={() => setFolderModalOpen(false)} />
    </div>
  );
}
