import { cn } from '@lib/utils/cn';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
  className?: string;
}

/** A labeled range input, styled consistently for the canvas toolbar (stroke width, opacity, zoom…). */
export function Slider({ label, value, min, max, step = 1, onChange, formatValue, className }: SliderProps) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="flex items-center justify-between text-xs font-medium text-ink/50 dark:text-paper/50">
        <span>{label}</span>
        <span className="tabular-nums text-ink/70 dark:text-paper/70">
          {formatValue ? formatValue(value) : value}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ink/10 accent-prussian-600 dark:bg-paper/15"
      />
    </label>
  );
}
