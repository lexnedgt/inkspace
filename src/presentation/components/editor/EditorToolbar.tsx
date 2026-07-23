import { useRef } from 'react';
import type { Editor } from '@tiptap/react';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Highlighter,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  ListChecks,
  Quote,
  Code2,
  Minus,
  Table as TableIcon,
  ImagePlus,
  Link as LinkIcon,
  Undo2,
  Redo2,
} from 'lucide-react';
import { IconButton } from '@presentation/components/common/IconButton';
import { GlassPanel } from '@presentation/components/common/GlassPanel';

interface EditorToolbarProps {
  editor: Editor | null;
}

/**
 * Formatting toolbar for the TipTap rich text editor. Every button reads
 * its "active" state directly from the editor, so the toolbar always
 * reflects the caret's current formatting.
 */
export function EditorToolbar({ editor }: EditorToolbarProps) {
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  if (!editor) return null;

  const insertImageFromFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        editor.chain().focus().setImage({ src: reader.result }).run();
      }
    };
    reader.readAsDataURL(file);
  };

  const insertLink = () => {
    const previousUrl = editor.getAttributes('link').href as string | undefined;
    // eslint-disable-next-line no-alert
    const url = window.prompt('Introduce la URL del enlace', previousUrl ?? 'https://');
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().unsetLink().run();
      return;
    }
    editor.chain().focus().setLink({ href: url }).run();
  };

  return (
    <GlassPanel intensity="strong" rounded="xl2" className="flex flex-wrap items-center gap-0.5 p-2">
      <IconButton label="Deshacer" size="sm" onClick={() => editor.chain().focus().undo().run()}>
        <Undo2 className="h-4 w-4" />
      </IconButton>
      <IconButton label="Rehacer" size="sm" onClick={() => editor.chain().focus().redo().run()}>
        <Redo2 className="h-4 w-4" />
      </IconButton>

      <Divider />

      <IconButton
        label="Encabezado 1"
        size="sm"
        active={editor.isActive('heading', { level: 1 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
      >
        <Heading1 className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Encabezado 2"
        size="sm"
        active={editor.isActive('heading', { level: 2 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        <Heading2 className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Encabezado 3"
        size="sm"
        active={editor.isActive('heading', { level: 3 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
      >
        <Heading3 className="h-4 w-4" />
      </IconButton>

      <Divider />

      <IconButton
        label="Negrita"
        size="sm"
        active={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Cursiva"
        size="sm"
        active={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Subrayado"
        size="sm"
        active={editor.isActive('underline')}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <UnderlineIcon className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Tachado"
        size="sm"
        active={editor.isActive('strike')}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Resaltado"
        size="sm"
        active={editor.isActive('highlight')}
        onClick={() => editor.chain().focus().toggleHighlight({ color: '#F3E6C4' }).run()}
      >
        <Highlighter className="h-4 w-4" />
      </IconButton>

      <Divider />

      <IconButton
        label="Lista con viñetas"
        size="sm"
        active={editor.isActive('bulletList')}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Lista numerada"
        size="sm"
        active={editor.isActive('orderedList')}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Checklist"
        size="sm"
        active={editor.isActive('taskList')}
        onClick={() => editor.chain().focus().toggleTaskList().run()}
      >
        <ListChecks className="h-4 w-4" />
      </IconButton>

      <Divider />

      <IconButton
        label="Cita"
        size="sm"
        active={editor.isActive('blockquote')}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quote className="h-4 w-4" />
      </IconButton>
      <IconButton
        label="Bloque de código"
        size="sm"
        active={editor.isActive('codeBlock')}
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
      >
        <Code2 className="h-4 w-4" />
      </IconButton>
      <IconButton label="Separador" size="sm" onClick={() => editor.chain().focus().setHorizontalRule().run()}>
        <Minus className="h-4 w-4" />
      </IconButton>

      <Divider />

      <IconButton
        label="Insertar tabla"
        size="sm"
        onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
      >
        <TableIcon className="h-4 w-4" />
      </IconButton>
      <IconButton label="Insertar imagen" size="sm" onClick={() => imageInputRef.current?.click()}>
        <ImagePlus className="h-4 w-4" />
      </IconButton>
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) insertImageFromFile(file);
          event.target.value = '';
        }}
      />
      <IconButton label="Enlace" size="sm" active={editor.isActive('link')} onClick={insertLink}>
        <LinkIcon className="h-4 w-4" />
      </IconButton>
    </GlassPanel>
  );
}

function Divider() {
  return <div className="mx-1 h-6 w-px bg-line-light dark:bg-line-dark" />;
}
