import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react';

interface UIContextValue {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  activeFolderId: string | null;
  setActiveFolderId: (id: string | null) => void;
}

export const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);

  const toggleSidebar = useCallback(() => setSidebarOpen((prev) => !prev), []);

  const value = useMemo(
    () => ({
      isSidebarOpen,
      toggleSidebar,
      setSidebarOpen,
      activeFolderId,
      setActiveFolderId,
    }),
    [isSidebarOpen, toggleSidebar, activeFolderId],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}
