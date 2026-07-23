import { Sun, Moon, Monitor } from 'lucide-react';
import { GlassPanel } from '@presentation/components/common/GlassPanel';
import { useTheme, type ThemeMode } from '@presentation/hooks/useTheme';
import { cn } from '@lib/utils/cn';

const THEME_OPTIONS: { mode: ThemeMode; label: string; icon: typeof Sun; description: string }[] = [
  { mode: 'light', label: 'Claro', icon: Sun, description: 'Fondo papel, ideal para espacios luminosos.' },
  { mode: 'dark', label: 'Oscuro', icon: Moon, description: 'Fondo tinta, ideal para poca luz.' },
  { mode: 'system', label: 'Sistema', icon: Monitor, description: 'Sigue el ajuste de tu dispositivo.' },
];

export function SettingsPage() {
  const { mode, setMode } = useTheme();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <section>
        <h2 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50">
          Apariencia
        </h2>
        <GlassPanel intensity="subtle" rounded="xl2" className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
          {THEME_OPTIONS.map(({ mode: optionMode, label, icon: Icon, description }) => (
            <button
              key={optionMode}
              type="button"
              onClick={() => setMode(optionMode)}
              className={cn(
                'flex flex-col items-start gap-2 rounded-xl border border-transparent p-3 text-left transition-colors duration-150',
                'hover:bg-ink/5 dark:hover:bg-paper/8',
                mode === optionMode && 'border-prussian-400/40 bg-prussian-500/8',
              )}
            >
              <Icon className="h-5 w-5 text-ink/60 dark:text-paper/60" />
              <span className="text-sm font-medium text-ink dark:text-paper">{label}</span>
              <span className="text-xs text-ink/45 dark:text-paper/45">{description}</span>
            </button>
          ))}
        </GlassPanel>
      </section>

      <section>
        <h2 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50">
          Acerca de
        </h2>
        <GlassPanel intensity="subtle" rounded="xl2" className="p-4 text-sm text-ink/60 dark:text-paper/60">
          InkSpace — base de la fase 1. El editor de texto, el lienzo de dibujo, el OCR y las
          funciones de IA se incorporarán en fases posteriores sobre esta misma arquitectura.
        </GlassPanel>
      </section>
    </div>
  );
}
