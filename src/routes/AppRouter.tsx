import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@presentation/components/layout/MainLayout';
import { DashboardPage } from '@presentation/pages/DashboardPage';
import { PinnedPage } from '@presentation/pages/PinnedPage';
import { FavoritesPage } from '@presentation/pages/FavoritesPage';
import { TrashPage } from '@presentation/pages/TrashPage';
import { SettingsPage } from '@presentation/pages/SettingsPage';
import { NotebookPage } from '@presentation/pages/NotebookPage';
import { FolderPage } from '@presentation/pages/FolderPage';
import { NoteEditorPage } from '@presentation/pages/NoteEditorPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'pinned', element: <PinnedPage /> },
      { path: 'favorites', element: <FavoritesPage /> },
      { path: 'trash', element: <TrashPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'notebooks/:notebookId', element: <NotebookPage /> },
      { path: 'notebooks/:notebookId/notes/:noteId', element: <NoteEditorPage /> },
      { path: 'folders/:folderId', element: <FolderPage /> },
    ],
  },
]);
