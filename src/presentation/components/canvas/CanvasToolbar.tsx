import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MousePointer2,
  Pen,
  Pencil,
  Highlighter,
  Eraser,
  Ruler,
  Square,
  Circle as CircleIcon,
  Minus,
  Triangle as TriangleIcon,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Palette,
  LayoutTemplate,
  Trash2,
} from 'lucide-react';
import { GlassPanel } from '@presentation/components/common/GlassPanel';
import { IconButton } from '@presentation/components/common/IconButton';
import { Slider } from '@presentation/components/common/Slider';
import { CanvasColorPicker } from './CanvasColorPicker';
import { CANVAS_TEMPLATE_ORDER } from './canvasTools';
import type { DrawingTool, CanvasStrokeSettings } from './canvasTools';
import { CANVAS_TEMPLATE_LABELS, type CanvasTemplate } from '@core/domain/value-objects/CanvasTemplate';
import { cn } from '@lib/utils/cn';

interface CanvasToolbarProps {
  tool: DrawingTool;
  onToolChange: (tool: DrawingTool) => void;
  stroke: CanvasStrokeSettings;
  onStrokeChange: (stroke: CanvasStrokeSettings) => void;
  template: CanvasTemplate;
  onTemplateChange: (template: CanvasTemplate) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onClear: () => void;
  zoomPercent: number;
}

const TOOL_BUTTONS: { tool: DrawingTool; icon: typeof Pen; label: string }[] = [
  { tool: 'select', icon: MousePointer2, label: 'Selector' },
  { tool: 'pen', icon: Pen, label: 'Bolígrafo' },
  { tool: 'pencil', icon: Pencil, label: 'Lápiz' },
  { tool: 'marker', icon: Highlighter, label: 'Marcador' },
  { tool: 'eraser', icon: Eraser, label: 'Borrador' },
  { tool: 'ruler', icon: Ruler, label: 'Regla' },
  { tool: 'rectangle', icon: Square, label: 'Rectángulo' },
  { tool: 'circle', icon: CircleIcon, label: 'Círculo' },
  { tool: 'line', icon: Minus, label: 'Línea' },
  { tool: 'triangle', icon: TriangleIcon, label: 'Triángulo' },
];

/** Full toolbar for the drawing canvas: tools, color, stroke, templates, zoom and history. */
export function CanvasToolbar({
  tool,
  onToolChange,
  stroke,
  onStrokeChange,
  template,
  onTemplateChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onZoomIn,
  onZoomOut,
  onClear,
  zoomPercent,
}: CanvasToolbarProps) {
  const [openPopover, setOpenPopover] = useState<'color' | 'template' | null>(null);

  return (
    <GlassPanel intensity="strong" rounded="xl2" className="flex flex-wrap items-center gap-1 p-2">
      <div className="flex flex-wrap items-center gap-0.5">
        {TOOL_BUTTONS.map(({ tool: t, icon: Icon, label }) => (
          <IconButton key={t} label={label} size="sm" active={tool === t} onClick={() => onToolChange(t)}>
            <Icon className="h-4 w-4" />
          </IconButton>
        ))}
      </div>

      <div className="mx-1 h-6 w-px bg-line-light dark:bg-line-dark" />

      <div className="relative">
        <IconButton
          label="Color"
          size="sm"
          active={openPopover === 'color'}
          onClick={() => setOpenPopover((prev) => (prev === 'color' ? null : 'color'))}
        >
          <span className="relative flex h-4 w-4 items-center justify-center">
            <Palette className="h-4 w-4" />
            <span
              className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white/70"
              style={{ backgroundColor: stroke.color }}
            />
          </span>
        </IconButton>

        <AnimatePresence>
          {openPopover === 'color' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -2 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 top-full z-40 mt-2 w-56"
            >
              <GlassPanel intensity="strong" rounded="xl" className="p-3">
                <CanvasColorPicker value={stroke.color} onChange={(color) => onStrokeChange({ ...stroke, color })} />
                <div className="mt-3 flex flex-col gap-2 border-t border-line-light pt-3 dark:border-line-dark">
                  <Slider
                    label="Grosor"
                    value={stroke.width}
                    min={1}
                    max={40}
                    onChange={(width) => onStrokeChange({ ...stroke, width })}
                    formatValue={(v) => `${v}px`}
                  />
                  <Slider
                    label="Opacidad"
                    value={Math.round(stroke.opacity * 100)}
                    min={5}
                    max={100}
                    onChange={(value) => onStrokeChange({ ...stroke, opacity: value / 100 })}
                    formatValue={(v) => `${v}%`}
                  />
                  <Slider
                    label="Suavizado"
                    value={stroke.smoothing}
                    min={0}
                    max={5}
                    step={0.5}
                    onChange={(smoothing) => onStrokeChange({ ...stroke, smoothing })}
                  />
                </div>
              </GlassPanel>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative">
        <IconButton
          label="Plantilla"
          size="sm"
          active={openPopover === 'template'}
          onClick={() => setOpenPopover((prev) => (prev === 'template' ? null : 'template'))}
        >
          <LayoutTemplate className="h-4 w-4" />
        </IconButton>

        <AnimatePresence>
          {openPopover === 'template' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -2 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 top-full z-40 mt-2 w-44"
            >
              <GlassPanel intensity="strong" rounded="xl" className="flex flex-col gap-0.5 p-1.5">
                {CANVAS_TEMPLATE_ORDER.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      onTemplateChange(t);
                      setOpenPopover(null);
                    }}
                    className={cn(
                      'rounded-lg px-2.5 py-1.5 text-left text-sm font-medium text-ink/70 transition-colors duration-150 dark:text-paper/70',
                      'hover:bg-ink/6 dark:hover:bg-paper/10',
                      template === t && 'bg-prussian-500/12 text-prussian-800 dark:text-prussian-200',
                    )}
                  >
                    {CANVAS_TEMPLATE_LABELS[t]}
                  </button>
                ))}
              </GlassPanel>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mx-1 h-6 w-px bg-line-light dark:bg-line-dark" />

      <IconButton label="Deshacer" size="sm" onClick={onUndo} disabled={!canUndo}>
        <Undo2 className="h-4 w-4" />
      </IconButton>
      <IconButton label="Rehacer" size="sm" onClick={onRedo} disabled={!canRedo}>
        <Redo2 className="h-4 w-4" />
      </IconButton>

      <div className="mx-1 h-6 w-px bg-line-light dark:bg-line-dark" />

      <IconButton label="Alejar" size="sm" onClick={onZoomOut}>
        <ZoomOut className="h-4 w-4" />
      </IconButton>
      <span className="w-10 text-center text-xs font-medium tabular-nums text-ink/50 dark:text-paper/50">
        {zoomPercent}%
      </span>
      <IconButton label="Acercar" size="sm" onClick={onZoomIn}>
        <ZoomIn className="h-4 w-4" />
      </IconButton>

      <div className="mx-1 h-6 w-px bg-line-light dark:bg-line-dark" />

      <IconButton label="Vaciar lienzo" size="sm" onClick={onClear}>
        <Trash2 className="h-4 w-4" />
      </IconButton>
    </GlassPanel>
  );
}
