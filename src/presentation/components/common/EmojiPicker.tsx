import { useState } from 'react';
import type { IconValue } from '@core/domain/value-objects/IconValue';
import { EMOJI_GROUPS } from '@lib/constants/icons';
import { cn } from '@lib/utils/cn';

interface EmojiPickerProps {
  value: IconValue;
  onChange: (icon: IconValue) => void;
}

/** Tabbed emoji grid, used as an alternative to IconPicker for a more personal touch. */
export function EmojiPicker({ value, onChange }: EmojiPickerProps) {
  const [activeGroup, setActiveGroup] = useState(0);
  const group = EMOJI_GROUPS[activeGroup];

  return (
    <div>
      <div className="mb-2 flex gap-1 border-b border-line-light pb-2 dark:border-line-dark">
        {EMOJI_GROUPS.map((g, index) => (
          <button
            key={g.label}
            type="button"
            onClick={() => setActiveGroup(index)}
            className={cn(
              'rounded-md px-2 py-1 text-xs font-medium text-ink/50 transition-colors dark:text-paper/50',
              'hover:text-ink dark:hover:text-paper',
              activeGroup === index && 'bg-ink/5 text-ink dark:bg-paper/10 dark:text-paper',
            )}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label="Emojis">
        {group?.emojis.map((emoji) => {
          const isSelected = value.kind === 'emoji' && value.value === emoji;
          return (
            <button
              key={emoji}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange({ kind: 'emoji', value: emoji })}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-lg text-lg transition-colors duration-150',
                'hover:bg-ink/5 dark:hover:bg-paper/10',
                isSelected && 'bg-prussian-500/15',
              )}
            >
              {emoji}
            </button>
          );
        })}
      </div>
    </div>
  );
}
