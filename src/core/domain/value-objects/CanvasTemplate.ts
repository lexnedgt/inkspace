/**
 * Background templates offered by the drawing canvas. Each is rendered as
 * a repeating pattern (or fixed layout, for Cornell/Planner) behind the
 * Fabric.js drawing surface — never part of the saved strokes themselves,
 * so switching template never destroys ink.
 */
export const CANVAS_TEMPLATES = [
  'blank',
  'lined',
  'grid',
  'dotted',
  'cornell',
  'planner',
  'engineering',
  'math',
] as const;

export type CanvasTemplate = (typeof CANVAS_TEMPLATES)[number];

export const DEFAULT_CANVAS_TEMPLATE: CanvasTemplate = 'blank';

export const CANVAS_TEMPLATE_LABELS: Record<CanvasTemplate, string> = {
  blank: 'Blanca',
  lined: 'Rayada',
  grid: 'Cuadriculada',
  dotted: 'Punteada',
  cornell: 'Cornell',
  planner: 'Planner',
  engineering: 'Ingeniería',
  math: 'Matemática',
};
