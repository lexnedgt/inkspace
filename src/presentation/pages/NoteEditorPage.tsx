import { useMemo, useRef, useState, useCallback, useEffect } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import { db } from '@core/infrastructure/db/InkSpaceDB';
import { noteService } from '@core/infrastructure/container';
import { IconButton } from '@presentation/components/common/IconButton';
import { TipTapEditor } from '@presentation/components/editor/TipTapEditor';
import { DrawingCanvas, type DrawingCanvasHandle } from '@presentation/components/canvas/DrawingCanvas';
import { CanvasToolbar } from '@presentation/components/canvas/CanvasToolbar';
import { useAutosave } from '@presentation/hooks/useAutosave';
import { extractPlainText } from '@lib/utils/richText';
import { DEFAULT_STROKE_SETTINGS, BRUSH_PRESETS } from '@presentation/components/canvas/canvasTools';
import type { DrawingTool, CanvasStrokeSettings } from '@presentation/components/canvas/canvasTools';
import type { NoteContent, RichTextDocument, DrawingNoteContent } from '@core/domain/value-objects/NoteContent';
import { emptyDrawingContent } from '@core/domain/value-objects/NoteContent';

export function NoteEditorPage() {
  const { noteId } = useParams<{ notebookId: string; noteId: string }>();
  return <NoteEditorPageInner key={noteId} />;
}

/**
 * The core editing surface: routes to either the TipTap rich text editor
 * or the Fabric.js drawing canvas depending on the note's kind, with
 * autosave to IndexedDB and no data loss on reload (content is persisted
 * on every debounced change, and the note is re-read fresh on mount).
 *
 * Mounted fresh per `noteId` (see the `key` in `NoteEditorPage` above) so
 * local UI state — title draft, active tool, undo history — never leaks
 * from one note into another when navigating directly between notes.
 */
function NoteEditorPageInner() {
  const { noteId } = useParams<{ notebookId: string; noteId: string }>();
  const navigate = useNavigate();
  const note = useLiveQuery(() => (noteId ? db.notes.get(noteId) : undefined), [noteId]);

  const [title, setTitle] = useState<string | null>(null);
  const [tool, setTool] = useState<DrawingTool>('pen');
  const [stroke, setStroke] = useState<CanvasStrokeSettings>(DEFAULT_STROKE_SETTINGS);
  const [historyState, setHistoryState] = useState({ canUndo: false, canRedo: false });
  const [zoomPercent, setZoomPercent] = useState(100);
  const canvasHandleRef = useRef<DrawingCanvasHandle | null>(null);

  const contentAutosave = useAutosave<NoteContent>(async (content) => {
    if (!noteId) return;
    const preview = content.kind === 'text' ? extractPlainText(content.document) : '';
    await noteService.update(noteId, { content, preview });
  }, 700);

  const titleAutosave = useAutosave<string>(async (nextTitle) => {
    if (!noteId) return;
    await noteService.rename(noteId, nextTitle || 'Nota sin título');
  }, 500);

  const handleToolChange = useCallback((next: DrawingTool) => {
    setTool(next);
    if (next === 'pen' || next === 'pencil' || next === 'marker' || next === 'eraser') {
      const preset = BRUSH_PRESETS[next];
      setStroke((prev) => ({ ...prev, width: preset.width, opacity: preset.opacity, smoothing: preset.smoothing }));
    }
  }, []);

  // Flush any pending debounced save when navigating away — otherwise the
  // last edit made within the debounce window (e.g. the final keystroke
  // right before hitting "back") would be cancelled and lost.
  useEffect(() => {
    return () => {
      void contentAutosave.flush();
      void titleAutosave.flush();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const displayTitle = title ?? note?.title ?? '';

  const drawingContent: DrawingNoteContent | null = useMemo(() => {
    if (!note || note.kind !== 'drawing') return null;
    return note.content?.kind === 'drawing' ? note.content : emptyDrawingContent();
  }, [note]);

  if (note === undefined) return null;
  if (!note) return <Navigate to="/" replace />;

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center gap-3">
        <IconButton label="Volver al cuaderno" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" />
        </IconButton>

        <input
          value={displayTitle}
          onChange={(event) => {
            setTitle(event.target.value);
            titleAutosave.notifyChange(event.target.value);
          }}
          placeholder="Nota sin título"
          className="min-w-0 flex-1 bg-transparent font-display text-xl font-medium text-ink placeholder:text-ink/30 focus:outline-none dark:text-paper dark:placeholder:text-paper/30"
        />

        <SaveIndicator
          status={contentAutosave.status === 'saving' || titleAutosave.status === 'saving' ? 'saving' : 'saved'}
        />
      </div>

      {note.kind === 'drawing' && drawingContent ? (
        <div className="flex flex-1 flex-col gap-4 overflow-hidden">
          <CanvasToolbar
            tool={tool}
            onToolChange={handleToolChange}
            stroke={stroke}
            onStrokeChange={setStroke}
            template={drawingContent.template}
            onTemplateChange={(template) => contentAutosave.notifyChange({ ...drawingContent, template })}
            canUndo={historyState.canUndo}
            canRedo={historyState.canRedo}
            onUndo={() => canvasHandleRef.current?.undo()}
            onRedo={() => canvasHandleRef.current?.redo()}
            onZoomIn={() => canvasHandleRef.current?.zoomIn()}
            onZoomOut={() => canvasHandleRef.current?.zoomOut()}
            onClear={() => canvasHandleRef.current?.clear()}
            zoomPercent={zoomPercent}
          />
          <div className="flex-1 overflow-auto rounded-xl2 p-6">
            <DrawingCanvas
              ref={canvasHandleRef}
              content={drawingContent}
              tool={tool}
              stroke={stroke}
              onChange={(content) => contentAutosave.notifyChange(content)}
              onHistoryChange={setHistoryState}
              onZoomChange={(zoom) => setZoomPercent(Math.round(zoom * 100))}
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pb-8">
          <TipTapEditor
            document={note.content?.kind === 'text' ? note.content.document : { type: 'doc', content: [] }}
            onChange={(document: RichTextDocument) =>
              contentAutosave.notifyChange({ kind: 'text', document })
            }
          />
        </div>
      )}
    </div>
  );
}

function SaveIndicator({ status }: { status: 'saving' | 'saved' }) {
  return (
    <span className="flex items-center gap-1.5 text-xs font-medium text-ink/40 dark:text-paper/40">
      {status === 'saving' ? (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Guardando…
        </>
      ) : (
        <>
          <Check className="h-3.5 w-3.5" />
          Guardado
        </>
      )}
    </span>
  );
}
