import type { IconValue } from '@core/domain/value-objects/IconValue';
import { DynamicIcon } from './DynamicIcon';
import { cn } from '@lib/utils/cn';

interface IconPickerProps {
  names: readonly string[];
  value: IconValue;
  onChange: (icon: IconValue) => void;
}

/** Grid of selectable Lucide icons, used inside the Folder/Notebook icon picker. */
export function IconPicker({ names, value, onChange }: IconPickerProps) {
  return (
    <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label="Iconos">
      {names.map((name) => {
        const isSelected = value.kind === 'icon' && value.name === name;
        return (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={isSelected}
            onClick={() => onChange({ kind: 'icon', name })}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-lg text-ink/70 transition-colors duration-150 dark:text-paper/70',
              'hover:bg-ink/5 dark:hover:bg-paper/10',
              isSelected && 'bg-prussian-500/15 text-prussian-700 dark:text-prussian-300',
            )}
          >
            <DynamicIcon name={name} className="h-4.5 w-4.5" size={18} />
          </button>
        );
      })}
    </div>
  );
}
