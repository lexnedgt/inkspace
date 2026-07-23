import { useEffect, useRef, useCallback, useImperativeHandle, forwardRef } from 'react';
import { Canvas, PencilBrush, Rect, Circle, Line, Triangle, type FabricObject } from 'fabric';
import type { DrawingNoteContent } from '@core/domain/value-objects/NoteContent';
import { useCanvasHistory } from './useCanvasHistory';
import { getTemplateBackgroundStyle } from '@lib/constants/canvasTemplates';
import { useTheme } from '@presentation/hooks/useTheme';
import type { DrawingTool, CanvasStrokeSettings } from './canvasTools';
import { SHAPE_TOOLS } from './canvasTools';

export interface DrawingCanvasHandle {
  undo: () => void;
  redo: () => void;
  clear: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
}

interface DrawingCanvasProps {
  content: DrawingNoteContent;
  tool: DrawingTool;
  stroke: CanvasStrokeSettings;
  onChange: (content: DrawingNoteContent) => void;
  onHistoryChange?: (state: { canUndo: boolean; canRedo: boolean }) => void;
  onZoomChange?: (zoom: number) => void;
}

/** Minimal shape of the payload Fabric.js passes to mouse:down/move/up
 *  handlers. Typed locally (rather than trusting third-party event type
 *  export names across Fabric versions) since we only ever read `.e`. */
interface FabricMouseEvent {
  e: Event;
}

/** Fabric object custom-data key stamped on eraser strokes so they can be
 *  identified later if needed (e.g. for a future "eraser-only undo"). */
const ERASER_FLAG = 'inkspaceIsEraser';

/**
 * Wraps a Fabric.js canvas for freehand drawing, shapes, selection and an
 * angle-snapping "ruler" tool. All persistence flows through `onChange`,
 * which the parent (NoteEditorPage) debounces into IndexedDB — this
 * component never talks to the database directly.
 */
export const DrawingCanvas = forwardRef<DrawingCanvasHandle, DrawingCanvasProps>(
  ({ content, tool, stroke, onChange, onHistoryChange, onZoomChange }, ref) => {
    const canvasElRef = useRef<HTMLCanvasElement | null>(null);
    const fabricRef = useRef<Canvas | null>(null);
    const history = useCanvasHistory();
    const isRestoringRef = useRef(false);
    const shapeDraftRef = useRef<FabricObject | null>(null);
    const shapeOriginRef = useRef<{ x: number; y: number } | null>(null);
    const { resolvedTheme } = useTheme();

    const emitChange = useCallback(() => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      onChange({
        kind: 'drawing',
        template: content.template,
        canvasJSON: canvas.toJSON(),
        width: content.width,
        height: content.height,
      });
    }, [content.template, content.width, content.height, onChange]);

    const snapshot = useCallback(() => {
      const canvas = fabricRef.current;
      if (!canvas || isRestoringRef.current) return;
      history.push(JSON.stringify(canvas.toJSON()));
      onHistoryChange?.({ canUndo: history.canUndo(), canRedo: history.canRedo() });
    }, [history, onHistoryChange]);

    const restoreSnapshot = useCallback(
      (json: string | null) => {
        const canvas = fabricRef.current;
        if (!canvas || !json) return;
        isRestoringRef.current = true;
        canvas.loadFromJSON(JSON.parse(json), () => {
          canvas.renderAll();
          isRestoringRef.current = false;
          emitChange();
          onHistoryChange?.({ canUndo: history.canUndo(), canRedo: history.canRedo() });
        });
      },
      [emitChange, history, onHistoryChange],
    );

    // --- Initialize the Fabric canvas once ---------------------------------
    useEffect(() => {
      if (!canvasElRef.current) return;

      const canvas = new Canvas(canvasElRef.current, {
        width: content.width,
        height: content.height,
        backgroundColor: 'transparent',
        selection: true,
        preserveObjectStacking: true,
      });
      fabricRef.current = canvas;

      if (content.canvasJSON) {
        isRestoringRef.current = true;
        canvas.loadFromJSON(content.canvasJSON, () => {
          canvas.renderAll();
          isRestoringRef.current = false;
          history.reset(JSON.stringify(canvas.toJSON()));
        });
      } else {
        history.reset(JSON.stringify(canvas.toJSON()));
      }

      const handleMutation = () => {
        if (isRestoringRef.current) return;
        snapshot();
        emitChange();
      };

      canvas.on('object:added', handleMutation);
      canvas.on('object:modified', handleMutation);
      canvas.on('object:removed', handleMutation);

      return () => {
        canvas.dispose();
        fabricRef.current = null;
      };
      // Only re-run if the note identity (its initial payload) truly changes;
      // tool/stroke changes are applied imperatively below, not by remounting.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [content.width, content.height]);

    // --- Keep the active tool & brush in sync -------------------------------
    useEffect(() => {
      const canvas = fabricRef.current;
      if (!canvas) return;

      const isFreehand = tool === 'pen' || tool === 'pencil' || tool === 'marker' || tool === 'eraser';
      canvas.isDrawingMode = isFreehand;
      canvas.selection = tool === 'select';
      canvas.forEachObject((object) => {
        object.selectable = tool === 'select';
        object.evented = tool === 'select';
      });

      if (isFreehand) {
        const brush = new PencilBrush(canvas);
        brush.color = tool === 'eraser' ? '#000000' : stroke.color;
        brush.width = stroke.width;
        brush.decimate = stroke.smoothing;
        canvas.freeDrawingBrush = brush;
      }
    }, [tool, stroke]);

    // --- Freehand path completion: tag erasers, apply opacity ---------------
    useEffect(() => {
      const canvas = fabricRef.current;
      if (!canvas) return;

      const handlePathCreated = (event: { path?: FabricObject }) => {
        const path = event.path;
        if (!path) return;

        if (tool === 'eraser') {
          path.set({ globalCompositeOperation: 'destination-out', selectable: false, evented: false });
          path.set(ERASER_FLAG, true);
          canvas.requestRenderAll();
          return;
        }

        path.set({ opacity: stroke.opacity });
        canvas.requestRenderAll();
      };

      canvas.on('path:created', handlePathCreated);
      return () => {
        canvas.off('path:created', handlePathCreated);
      };
    }, [tool, stroke.opacity]);

    // --- Shape tool: click-drag to create rectangle/circle/line/triangle ---
    useEffect(() => {
      const canvas = fabricRef.current;
      if (!canvas || !SHAPE_TOOLS.includes(tool)) return;

      canvas.isDrawingMode = false;
      canvas.selection = false;

      const handleDown = (event: FabricMouseEvent) => {
        const pointer = canvas.getPointer(event.e as MouseEvent);
        shapeOriginRef.current = { x: pointer.x, y: pointer.y };

        const common = {
          left: pointer.x,
          top: pointer.y,
          stroke: stroke.color,
          strokeWidth: stroke.width,
          fill: 'transparent',
          opacity: stroke.opacity,
          selectable: false,
        };

        let shape: FabricObject;
        if (tool === 'rectangle') {
          shape = new Rect({ ...common, width: 1, height: 1 });
        } else if (tool === 'circle') {
          shape = new Circle({ ...common, radius: 1 });
        } else if (tool === 'triangle') {
          shape = new Triangle({ ...common, width: 1, height: 1 });
        } else {
          shape = new Line([pointer.x, pointer.y, pointer.x, pointer.y], {
            stroke: stroke.color,
            strokeWidth: stroke.width,
            opacity: stroke.opacity,
            selectable: false,
          });
        }

        shapeDraftRef.current = shape;
        canvas.add(shape);
      };

      const handleMove = (event: FabricMouseEvent) => {
        const shape = shapeDraftRef.current;
        const origin = shapeOriginRef.current;
        if (!shape || !origin) return;

        const pointer = canvas.getPointer(event.e as MouseEvent);
        const width = pointer.x - origin.x;
        const height = pointer.y - origin.y;

        if (tool === 'line') {
          (shape as unknown as Line).set({ x2: pointer.x, y2: pointer.y });
        } else if (tool === 'circle') {
          const radius = Math.sqrt(width ** 2 + height ** 2) / 2;
          (shape as unknown as Circle).set({
            radius,
            left: origin.x + width / 2 - radius,
            top: origin.y + height / 2 - radius,
          });
        } else {
          shape.set({
            left: width < 0 ? pointer.x : origin.x,
            top: height < 0 ? pointer.y : origin.y,
            width: Math.abs(width),
            height: Math.abs(height),
          });
        }
        canvas.requestRenderAll();
      };

      const handleUp = () => {
        if (shapeDraftRef.current) {
          shapeDraftRef.current.set({ selectable: true });
        }
        shapeDraftRef.current = null;
        shapeOriginRef.current = null;
      };

      canvas.on('mouse:down', handleDown);
      canvas.on('mouse:move', handleMove);
      canvas.on('mouse:up', handleUp);

      return () => {
        canvas.off('mouse:down', handleDown);
        canvas.off('mouse:move', handleMove);
        canvas.off('mouse:up', handleUp);
      };
    }, [tool, stroke]);

    // --- Ruler tool: click-drag draws a straight line snapped to 15° steps --
    useEffect(() => {
      const canvas = fabricRef.current;
      if (!canvas || tool !== 'ruler') return;

      canvas.isDrawingMode = false;
      canvas.selection = false;

      let origin: { x: number; y: number } | null = null;
      let draft: Line | null = null;

      const snapAngle = (dx: number, dy: number) => {
        const distance = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx);
        const step = Math.PI / 12; // 15°
        const snapped = Math.round(angle / step) * step;
        return {
          x: (origin as { x: number; y: number }).x + Math.cos(snapped) * distance,
          y: (origin as { x: number; y: number }).y + Math.sin(snapped) * distance,
        };
      };

      const handleDown = (event: FabricMouseEvent) => {
        const pointer = canvas.getPointer(event.e as MouseEvent);
        origin = { x: pointer.x, y: pointer.y };
        draft = new Line([pointer.x, pointer.y, pointer.x, pointer.y], {
          stroke: stroke.color,
          strokeWidth: stroke.width,
          opacity: stroke.opacity,
          strokeLineCap: 'round',
          selectable: false,
        });
        canvas.add(draft);
      };

      const handleMove = (event: FabricMouseEvent) => {
        if (!draft || !origin) return;
        const pointer = canvas.getPointer(event.e as MouseEvent);
        const end = snapAngle(pointer.x - origin.x, pointer.y - origin.y);
        draft.set({ x2: end.x, y2: end.y });
        canvas.requestRenderAll();
      };

      const handleUp = () => {
        if (draft) draft.set({ selectable: true });
        draft = null;
        origin = null;
      };

      canvas.on('mouse:down', handleDown);
      canvas.on('mouse:move', handleMove);
      canvas.on('mouse:up', handleUp);

      return () => {
        canvas.off('mouse:down', handleDown);
        canvas.off('mouse:move', handleMove);
        canvas.off('mouse:up', handleUp);
      };
    }, [tool, stroke]);

    // --- Imperative controls (undo/redo/clear/zoom) exposed to the toolbar --
    useImperativeHandle(
      ref,
      () => ({
        undo: () => restoreSnapshot(history.undo()),
        redo: () => restoreSnapshot(history.redo()),
        clear: () => {
          const canvas = fabricRef.current;
          if (!canvas) return;
          canvas.clear();
          snapshot();
          emitChange();
        },
        zoomIn: () => {
          const canvas = fabricRef.current;
          if (!canvas) return;
          const next = Math.min(3, canvas.getZoom() * 1.2);
          canvas.setZoom(next);
          onZoomChange?.(next);
        },
        zoomOut: () => {
          const canvas = fabricRef.current;
          if (!canvas) return;
          const next = Math.max(0.4, canvas.getZoom() / 1.2);
          canvas.setZoom(next);
          onZoomChange?.(next);
        },
        resetZoom: () => {
          const canvas = fabricRef.current;
          if (!canvas) return;
          canvas.setZoom(1);
          onZoomChange?.(1);
        },
      }),
      [restoreSnapshot, history, snapshot, emitChange, onZoomChange],
    );

    const backgroundStyle = getTemplateBackgroundStyle(content.template, resolvedTheme === 'dark');

    return (
      <div
        className="relative mx-auto rounded-2xl bg-paper-soft shadow-glass dark:bg-ink-soft dark:shadow-glass-dark"
        style={{ width: content.width, height: content.height }}
      >
        <div className="absolute inset-0 rounded-2xl" style={backgroundStyle} aria-hidden="true" />
        <canvas ref={canvasElRef} />
      </div>
    );
  },
);

DrawingCanvas.displayName = 'DrawingCanvas';
