import { useEffect, useState } from 'react';
import { Modal } from '@presentation/components/common/Modal';
import { Button } from '@presentation/components/common/Button';
import { ColorPicker } from '@presentation/components/common/ColorPicker';
import { ACCENT_COLOR_STYLES } from '@lib/constants/colors';
import { cn } from '@lib/utils/cn';
import type { NotebookCover } from '@core/domain/value-objects/NotebookCover';
import type { AccentColor } from '@core/domain/value-objects/Color';

interface CoverPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  cover: NotebookCover;
  onConfirm: (cover: NotebookCover) => void;
}

const PATTERNS: { pattern: 'lined' | 'grid' | 'dotted'; label: string }[] = [
  { pattern: 'lined', label: 'Rayada' },
  { pattern: 'grid', label: 'Cuadriculada' },
  { pattern: 'dotted', label: 'Punteada' },
];

/** Lets the person edit a Notebook's cover: a flat accent color, a textured pattern, or a custom image URL. */
export function CoverPickerModal({ isOpen, onClose, cover, onConfirm }: CoverPickerModalProps) {
  const [kind, setKind] = useState<NotebookCover['kind']>(cover.kind);
  const [color, setColor] = useState<AccentColor>(cover.kind !== 'image' ? cover.color : 'prussian');
  const [pattern, setPattern] = useState<'lined' | 'grid' | 'dotted'>(
    cover.kind === 'pattern' ? cover.pattern : 'lined',
  );
  const [imageUrl, setImageUrl] = useState(cover.kind === 'image' ? cover.url : '');

  useEffect(() => {
    if (!isOpen) return;
    setKind(cover.kind);
    setColor(cover.kind !== 'image' ? cover.color : 'prussian');
    setPattern(cover.kind === 'pattern' ? cover.pattern : 'lined');
    setImageUrl(cover.kind === 'image' ? cover.url : '');
  }, [isOpen, cover]);

  const handleConfirm = () => {
    if (kind === 'color') onConfirm({ kind: 'color', color });
    else if (kind === 'pattern') onConfirm({ kind: 'pattern', pattern, color });
    else if (imageUrl.trim()) onConfirm({ kind: 'image', url: imageUrl.trim() });
    onClose();
  };

  const previewStyles = ACCENT_COLOR_STYLES[color];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Portada del cuaderno"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleConfirm}>
            Guardar
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div
          className={cn('flex h-20 items-center justify-center rounded-xl text-xs font-medium', previewStyles.bg, previewStyles.text)}
          style={kind === 'image' && imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
        >
          {kind !== 'image' && 'Vista previa'}
        </div>

        <div className="inline-flex rounded-lg bg-ink/5 p-0.5 dark:bg-paper/10">
          {(['color', 'pattern', 'image'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={cn(
                'flex-1 rounded-md px-3 py-1.5 text-xs font-medium text-ink/60 transition-colors dark:text-paper/60',
                kind === k && 'bg-white text-ink shadow-soft dark:bg-ink-muted dark:text-paper',
              )}
            >
              {k === 'color' ? 'Color' : k === 'pattern' ? 'Patrón' : 'Imagen'}
            </button>
          ))}
        </div>

        {kind === 'color' && <ColorPicker value={color} onChange={setColor} />}

        {kind === 'pattern' && (
          <div className="flex flex-col gap-3">
            <ColorPicker value={color} onChange={setColor} />
            <div className="flex gap-2">
              {PATTERNS.map(({ pattern: p, label }) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPattern(p)}
                  className={cn(
                    'flex-1 rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors',
                    pattern === p
                      ? 'border-prussian-400 bg-prussian-500/10 text-prussian-800 dark:text-prussian-200'
                      : 'border-line-light text-ink/60 hover:bg-ink/5 dark:border-line-dark dark:text-paper/60 dark:hover:bg-paper/10',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {kind === 'image' && (
          <input
            value={imageUrl}
            onChange={(event) => setImageUrl(event.target.value)}
            placeholder="https://ejemplo.com/imagen.jpg"
            className="w-full rounded-xl border border-line-light bg-white/70 px-3 py-2 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:ring-2 focus:ring-prussian-400 dark:border-line-dark dark:bg-ink-muted/60 dark:text-paper dark:placeholder:text-paper/35"
          />
        )}
      </div>
    </Modal>
  );
}
