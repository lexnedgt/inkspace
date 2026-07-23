import { icons, HelpCircle, type LucideProps } from 'lucide-react';

interface DynamicIconProps extends LucideProps {
  name: string;
}

/**
 * Renders a Lucide icon by its string name (as stored on Folder/Notebook
 * entities). Falls back to a HelpCircle glyph if the name is unknown,
 * so a bad/legacy value never crashes the UI.
 */
export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const LucideComponent = (icons as Record<string, typeof HelpCircle>)[name];
  const Component = LucideComponent ?? HelpCircle;
  return <Component {...props} />;
}
