import type { CanvasTemplate } from '@core/domain/value-objects/CanvasTemplate';

/** Tools available on the drawing canvas toolbar. */
export const DRAWING_TOOLS = [
  'select',
  'pen',
  'pencil',
  'marker',
  'eraser',
  'ruler',
  'rectangle',
  'circle',
  'line',
  'triangle',
] as const;

export type DrawingTool = (typeof DRAWING_TOOLS)[number];

export const SHAPE_TOOLS: readonly DrawingTool[] = ['rectangle', 'circle', 'line', 'triangle'];
export const FREEHAND_TOOLS: readonly DrawingTool[] = ['pen', 'pencil', 'marker', 'eraser'];

export interface BrushPreset {
  width: number;
  opacity: number;
  /** Fabric PencilBrush `decimate` value: higher = smoother/simpler strokes. */
  smoothing: number;
}

/** Sensible defaults per freehand tool, tuned to feel distinct like Goodnotes' pen/pencil/marker. */
export const BRUSH_PRESETS: Record<'pen' | 'pencil' | 'marker' | 'eraser', BrushPreset> = {
  pen: { width: 2.5, opacity: 1, smoothing: 2 },
  pencil: { width: 1.5, opacity: 0.85, smoothing: 0.5 },
  marker: { width: 14, opacity: 0.35, smoothing: 3 },
  eraser: { width: 18, opacity: 1, smoothing: 1 },
};

export interface CanvasStrokeSettings {
  color: string;
  width: number;
  opacity: number;
  smoothing: number;
}

export const DEFAULT_STROKE_SETTINGS: CanvasStrokeSettings = {
  color: '#181B22',
  width: BRUSH_PRESETS.pen.width,
  opacity: BRUSH_PRESETS.pen.opacity,
  smoothing: BRUSH_PRESETS.pen.smoothing,
};

export const CANVAS_TEMPLATE_ORDER: CanvasTemplate[] = [
  'blank',
  'lined',
  'grid',
  'dotted',
  'cornell',
  'planner',
  'engineering',
  'math',
];
