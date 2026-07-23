import { useEffect } from 'react';
import { useEditor, EditorContent, type JSONContent } from '@tiptap/react';
import { TIPTAP_EXTENSIONS } from './tiptapExtensions';
import { EditorToolbar } from './EditorToolbar';
import type { RichTextDocument } from '@core/domain/value-objects/NoteContent';

interface TipTapEditorProps {
  document: RichTextDocument;
  onChange: (document: RichTextDocument) => void;
  editable?: boolean;
}

/**
 * The rich text editing surface. Keeps TipTap's own JSONContent type fully
 * inside this component/tiptap folder — the rest of the app only ever
 * sees the domain's `RichTextDocument` shape.
 */
export function TipTapEditor({ document, onChange, editable = true }: TipTapEditorProps) {
  const editor = useEditor({
    extensions: TIPTAP_EXTENSIONS,
    content: document as JSONContent,
    editable,
    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.getJSON() as RichTextDocument);
    },
    editorProps: {
      attributes: {
        class: 'ink-prose focus:outline-none min-h-[60vh] px-1 py-2',
      },
    },
  });

  // Keep the editor's content in sync if the note identity changes (e.g.
  // navigating from one note to another re-uses this mounted component's
  // editor instance only within the same note; NoteEditorPage keys the
  // editor by noteId, so this effect mainly guards against external
  // programmatic updates such as undo at the note level).
  useEffect(() => {
    if (!editor) return;
    const current = JSON.stringify(editor.getJSON());
    const incoming = JSON.stringify(document);
    if (current !== incoming) {
      editor.commands.setContent(document as JSONContent, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor]);

  return (
    <div className="flex flex-col gap-3">
      <EditorToolbar editor={editor} />
      <div className="rounded-xl2 bg-paper-soft/60 p-6 shadow-soft dark:bg-ink-soft/40">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
