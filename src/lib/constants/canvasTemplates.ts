import type { CSSProperties } from 'react';
import type { CanvasTemplate } from '@core/domain/value-objects/CanvasTemplate';

/**
 * Every template is expressed purely as CSS (gradients), never as pixels
 * baked into the canvas. That keeps switching templates instant, keeps the
 * saved drawing free of background noise, and makes dark mode automatic.
 */
export function getTemplateBackgroundStyle(template: CanvasTemplate, isDark: boolean): CSSProperties {
  const lineColor = isDark ? 'rgba(247,245,240,0.14)' : 'rgba(24,27,34,0.12)';
  const accentLine = isDark ? 'rgba(201,154,69,0.35)' : 'rgba(201,154,69,0.45)';
  const dotColor = isDark ? 'rgba(247,245,240,0.22)' : 'rgba(24,27,34,0.22)';

  switch (template) {
    case 'blank':
      return {};

    case 'lined':
      return {
        backgroundImage: `repeating-linear-gradient(to bottom, transparent, transparent 31px, ${lineColor} 32px)`,
        backgroundSize: '100% 32px',
      };

    case 'grid':
      return {
        backgroundImage: `repeating-linear-gradient(to bottom, transparent, transparent 23px, ${lineColor} 24px), repeating-linear-gradient(to right, transparent, transparent 23px, ${lineColor} 24px)`,
        backgroundSize: '24px 24px',
      };

    case 'dotted':
      return {
        backgroundImage: `radial-gradient(${dotColor} 1.4px, transparent 1.4px)`,
        backgroundSize: '20px 20px',
      };

    case 'cornell':
      return {
        backgroundImage: [
          `linear-gradient(to right, transparent calc(28% - 1px), ${accentLine} calc(28% - 1px), ${accentLine} 28%, transparent 28%)`,
          `linear-gradient(to top, transparent calc(18% - 1px), ${accentLine} calc(18% - 1px), ${accentLine} 18%, transparent 18%)`,
          `repeating-linear-gradient(to bottom, transparent, transparent 31px, ${lineColor} 32px)`,
        ].join(', '),
        backgroundSize: '100% 100%, 100% 100%, 100% 32px',
      };

    case 'planner':
      return {
        backgroundImage: [
          `linear-gradient(to bottom, transparent calc(10% - 1px), ${accentLine} calc(10% - 1px), ${accentLine} 10%, transparent 10%)`,
          `repeating-linear-gradient(to bottom, transparent, transparent 79px, ${lineColor} 80px)`,
          `repeating-linear-gradient(to right, transparent, transparent 99px, ${lineColor} 100px)`,
        ].join(', '),
        backgroundSize: '100% 100%, 100% 80px, 100px 100%',
      };

    case 'engineering':
      return {
        backgroundImage: `repeating-linear-gradient(to bottom, transparent, transparent 9px, ${lineColor} 10px), repeating-linear-gradient(to right, transparent, transparent 9px, ${lineColor} 10px)`,
        backgroundSize: '10px 10px',
      };

    case 'math':
      return {
        backgroundImage: `repeating-linear-gradient(to bottom, transparent, transparent 19px, ${lineColor} 20px), repeating-linear-gradient(to right, transparent, transparent 19px, ${lineColor} 20px)`,
        backgroundSize: '20px 20px',
      };

    default:
      return {};
  }
}
