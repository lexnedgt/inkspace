import type { RichTextDocument } from '@core/domain/value-objects/NoteContent';

/** Recursively concatenates text nodes into a flat string, for note previews. */
export function extractPlainText(document: RichTextDocument, maxLength = 160): string {
  const parts: string[] = [];

  function walk(node: RichTextDocument) {
    if (parts.join(' ').length >= maxLength) return;
    if (typeof node.text === 'string') {
      parts.push(node.text);
    }
    node.content?.forEach(walk);
  }

  walk(document);
  const text = parts.join(' ').replace(/\s+/g, ' ').trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}
