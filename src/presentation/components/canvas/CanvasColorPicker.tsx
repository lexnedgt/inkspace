import { useState, useEffect } from 'react';
import { hexToRgb, rgbToHex, isValidHex, type RgbColor } from '@lib/utils/color';
import { cn } from '@lib/utils/cn';

const PALETTE = [
  '#181B22', // ink
  '#2B4C72', // prussian
  '#C99A45', // gold
  '#3C6390',
  '#8C662A',
  '#3F6F52', // sage-ish green
  '#8B3A3A', // clay/rose red
  '#5B3A73', // plum
  '#5C6470', // slate
  '#B33F62', // rose
  '#F7F5F0', // paper (for dark backgrounds)
  '#FFFFFF',
];

interface CanvasColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
}

/** Palette swatches + HEX text input + individual R/G/B numeric inputs, for the drawing toolbar. */
export function CanvasColorPicker({ value, onChange }: CanvasColorPickerProps) {
  const [hexDraft, setHexDraft] = useState(value);
  const [rgb, setRgb] = useState<RgbColor>(() => hexToRgb(value));

  useEffect(() => {
    setHexDraft(value);
    setRgb(hexToRgb(value));
  }, [value]);

  const commitRgb = (next: RgbColor) => {
    setRgb(next);
    onChange(rgbToHex(next));
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-6 gap-1.5">
        {PALETTE.map((swatch) => (
          <button
            key={swatch}
            type="button"
            aria-label={swatch}
            onClick={() => onChange(swatch)}
            className={cn(
              'h-6 w-6 rounded-full border border-black/10 transition-transform duration-150 hover:scale-110',
              value.toLowerCase() === swatch.toLowerCase() && 'ring-2 ring-prussian-500 ring-offset-1',
            )}
            style={{ backgroundColor: swatch }}
          />
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span
          className="h-7 w-7 shrink-0 rounded-lg border border-black/10"
          style={{ backgroundColor: isValidHex(hexDraft) ? hexDraft : value }}
        />
        <input
          value={hexDraft}
          onChange={(event) => {
            const next = event.target.value;
            setHexDraft(next);
            if (isValidHex(next)) {
              const normalized = next.startsWith('#') ? next : `#${next}`;
              onChange(normalized);
              setRgb(hexToRgb(normalized));
            }
          }}
          placeholder="#000000"
          className="w-full rounded-lg border border-line-light bg-white/70 px-2 py-1.5 text-xs font-mono text-ink focus:outline-none focus:ring-2 focus:ring-prussian-400 dark:border-line-dark dark:bg-ink-muted/60 dark:text-paper"
        />
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {(['r', 'g', 'b'] as const).map((channel) => (
          <label key={channel} className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold uppercase text-ink/40 dark:text-paper/40">
              {channel}
            </span>
            <input
              type="number"
              min={0}
              max={255}
              value={rgb[channel]}
              onChange={(event) =>
                commitRgb({ ...rgb, [channel]: Math.min(255, Math.max(0, Number(event.target.value) || 0)) })
              }
              className="w-full rounded-lg border border-line-light bg-white/70 px-1.5 py-1 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-prussian-400 dark:border-line-dark dark:bg-ink-muted/60 dark:text-paper"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
