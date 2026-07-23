import { useState } from 'react';
import type { IconValue } from '@core/domain/value-objects/IconValue';
import { IconPicker } from './IconPicker';
import { EmojiPicker } from './EmojiPicker';
import { cn } from '@lib/utils/cn';

interface GlyphPickerProps {
  iconNames: readonly string[];
  value: IconValue;
  onChange: (icon: IconValue) => void;
}

type Tab = 'icons' | 'emoji';

/** Combines IconPicker and EmojiPicker behind two tabs, for Folder/Notebook creation. */
export function GlyphPicker({ iconNames, value, onChange }: GlyphPickerProps) {
  const [tab, setTab] = useState<Tab>(value.kind === 'emoji' ? 'emoji' : 'icons');

  return (
    <div>
      <div className="mb-3 inline-flex rounded-lg bg-ink/5 p-0.5 dark:bg-paper/10">
        {(['icons', 'emoji'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              'rounded-md px-3 py-1 text-xs font-medium text-ink/60 transition-colors dark:text-paper/60',
              tab === t && 'bg-white text-ink shadow-soft dark:bg-ink-muted dark:text-paper',
            )}
          >
            {t === 'icons' ? 'Iconos' : 'Emoji'}
          </button>
        ))}
      </div>

      {tab === 'icons' ? (
        <IconPicker names={iconNames} value={value} onChange={onChange} />
      ) : (
        <EmojiPicker value={value} onChange={onChange} />
      )}
    </div>
  );
}
