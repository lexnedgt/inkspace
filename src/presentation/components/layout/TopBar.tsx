import { Menu, Search, Plus } from 'lucide-react';
import { GlassPanel } from '@presentation/components/common/GlassPanel';
import { IconButton } from '@presentation/components/common/IconButton';
import { ThemeToggle } from './ThemeToggle';
import { useUI } from '@presentation/hooks/useUI';

interface TopBarProps {
  title: string;
  onNewNote?: () => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
}

/** Sticky top bar: sidebar toggle, page title, search, quick actions and theme control. */
export function TopBar({ title, onNewNote, searchValue, onSearchChange }: TopBarProps) {
  const { toggleSidebar } = useUI();

  return (
    <header>
      <GlassPanel
        intensity="regular"
        rounded="lg"
        className="flex h-16 shrink-0 items-center gap-3 px-4"
      >
        <IconButton label="Alternar barra lateral" onClick={toggleSidebar}>
          <Menu className="h-4.5 w-4.5" />
        </IconButton>

        <h1 className="font-display text-lg font-medium text-ink dark:text-paper md:text-xl">
          {title}
        </h1>

        <div className="ml-2 hidden flex-1 items-center gap-2 rounded-xl bg-ink/5 px-3 py-2 text-sm text-ink/50 sm:flex dark:bg-paper/8 dark:text-paper/50">
          <Search className="h-4 w-4 shrink-0" />
          <input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar cuadernos y notas…"
            className="w-full bg-transparent text-ink placeholder:text-ink/40 focus:outline-none dark:text-paper dark:placeholder:text-paper/40"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {onNewNote && (
            <IconButton label="Nueva nota" onClick={onNewNote} active>
              <Plus className="h-4.5 w-4.5" />
            </IconButton>
          )}
        </div>
      </GlassPanel>
    </header>
  );
}
