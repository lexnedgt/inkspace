import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme, type ThemeMode } from '@presentation/hooks/useTheme';
import { cn } from '@lib/utils/cn';

const OPTIONS: { mode: ThemeMode; icon: typeof Sun; label: string }[] = [
  { mode: 'light', icon: Sun, label: 'Claro' },
  { mode: 'system', icon: Monitor, label: 'Sistema' },
  { mode: 'dark', icon: Moon, label: 'Oscuro' },
];

/** Segmented control to switch between light / system / dark theme modes. */
export function ThemeToggle() {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Tema"
      className="inline-flex items-center gap-0.5 rounded-full bg-ink/5 p-1 dark:bg-paper/8"
    >
      {OPTIONS.map(({ mode: optionMode, icon: Icon, label }) => (
        <button
          key={optionMode}
          type="button"
          role="radio"
          aria-checked={mode === optionMode}
          aria-label={label}
          title={label}
          onClick={() => setMode(optionMode)}
          className={cn(
            'flex h-7 w-7 items-center justify-center rounded-full text-ink/50 transition-colors duration-150 dark:text-paper/50',
            mode === optionMode && 'bg-white text-ink shadow-soft dark:bg-ink-muted dark:text-paper',
          )}
        >
          <Icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}
