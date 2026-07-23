import type { CanvasTemplate } from './CanvasTemplate';

/**
 * TipTap's document shape, duplicated here (rather than imported from
 * `@tiptap/core`) so the domain layer stays free of editor-library
 * dependencies. Structurally identical to `JSONContent`.
 */
export interface RichTextDocument {
  type?: string;
  attrs?: Record<string, unknown>;
  content?: RichTextDocument[];
  text?: string;
  marks?: { type: string; attrs?: Record<string, unknown> }[];
  [key: string]: unknown;
}

export interface TextNoteContent {
  kind: 'text';
  document: RichTextDocument;
}

/** Fabric.js `canvas.toJSON()` output — kept as `unknown` since its exact
 * shape is an implementation detail of the Fabric.js version in use. */
export interface DrawingNoteContent {
  kind: 'drawing';
  template: CanvasTemplate;
  canvasJSON: unknown;
  width: number;
  height: number;
}

export type NoteContent = TextNoteContent | DrawingNoteContent;

export function emptyTextContent(): TextNoteContent {
  return { kind: 'text', document: { type: 'doc', content: [{ type: 'paragraph' }] } };
}

export function emptyDrawingContent(template: CanvasTemplate = 'blank'): DrawingNoteContent {
  return { kind: 'drawing', template, canvasJSON: null, width: 1400, height: 1980 };
}
