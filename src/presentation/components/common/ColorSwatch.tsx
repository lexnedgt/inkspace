import { Check } from 'lucide-react';
import type { AccentColor } from '@core/domain/value-objects/Color';
import { ACCENT_COLOR_STYLES } from '@lib/constants/colors';
import { cn } from '@lib/utils/cn';

interface ColorSwatchProps {
  color: AccentColor;
  selected?: boolean;
  onSelect?: (color: AccentColor) => void;
}

export function ColorSwatch({ color, selected = false, onSelect }: ColorSwatchProps) {
  const styles = ACCENT_COLOR_STYLES[color];

  return (
    <button
      type="button"
      aria-label={styles.label}
      aria-pressed={selected}
      onClick={() => onSelect?.(color)}
      className={cn(
        'flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-150 ease-glass hover:scale-110',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prussian-400 focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus-visible:ring-offset-ink',
        styles.dot,
      )}
    >
      {selected && <Check className="h-4 w-4 text-white drop-shadow" strokeWidth={3} />}
    </button>
  );
}
