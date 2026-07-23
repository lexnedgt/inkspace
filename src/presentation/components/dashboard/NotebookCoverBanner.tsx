import type { CSSProperties, ReactNode } from 'react';
import type { NotebookCover } from '@core/domain/value-objects/NotebookCover';
import { getTemplateBackgroundStyle } from '@lib/constants/canvasTemplates';
import { ACCENT_COLOR_STYLES } from '@lib/constants/colors';
import { useTheme } from '@presentation/hooks/useTheme';
import { cn } from '@lib/utils/cn';

interface NotebookCoverBannerProps {
  cover: NotebookCover;
  className?: string;
  children?: ReactNode;
}

/** Renders a Notebook's editable cover as a banner: flat color, textured pattern, or custom image. */
export function NotebookCoverBanner({ cover, className, children }: NotebookCoverBannerProps) {
  const { resolvedTheme } = useTheme();

  let style: CSSProperties = {};
  let colorClasses = '';

  if (cover.kind === 'color') {
    colorClasses = ACCENT_COLOR_STYLES[cover.color].bg;
  } else if (cover.kind === 'pattern') {
    colorClasses = ACCENT_COLOR_STYLES[cover.color].bg;
    style = getTemplateBackgroundStyle(cover.pattern, resolvedTheme === 'dark');
  } else {
    style = { backgroundImage: `url(${cover.url})`, backgroundSize: 'cover', backgroundPosition: 'center' };
  }

  return (
    <div className={cn('relative overflow-hidden', colorClasses, className)} style={style}>
      {children}
    </div>
  );
}
