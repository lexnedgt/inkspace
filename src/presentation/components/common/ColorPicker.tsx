import { ACCENT_COLORS, type AccentColor } from '@core/domain/value-objects/Color';
import { ColorSwatch } from './ColorSwatch';

interface ColorPickerProps {
  value: AccentColor;
  onChange: (color: AccentColor) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
      {ACCENT_COLORS.map((color) => (
        <ColorSwatch key={color} color={color} selected={color === value} onSelect={onChange} />
      ))}
    </div>
  );
}
