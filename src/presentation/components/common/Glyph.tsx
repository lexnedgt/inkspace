import type { IconValue } from '@core/domain/value-objects/IconValue';
import { DynamicIcon } from './DynamicIcon';
import { cn } from '@lib/utils/cn';

interface GlyphProps {
  value: IconValue;
  className?: string;
  emojiClassName?: string;
}

/** Renders an IconValue (either a Lucide icon or an emoji) uniformly. */
export function Glyph({ value, className, emojiClassName }: GlyphProps) {
  if (value.kind === 'emoji') {
    return (
      <span className={cn('leading-none', emojiClassName)} aria-hidden="true">
        {value.value}
      </span>
    );
  }

  return <DynamicIcon name={value.name} className={className} />;
}
