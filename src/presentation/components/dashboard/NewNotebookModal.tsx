import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '@presentation/components/common/Modal';
import { Button } from '@presentation/components/common/Button';
import { ColorPicker } from '@presentation/components/common/ColorPicker';
import { GlyphPicker } from '@presentation/components/common/GlyphPicker';
import { useNotebooks } from '@presentation/hooks/useNotebooks';
import { NOTEBOOK_ICON_NAMES } from '@lib/constants/icons';
import { DEFAULT_NOTEBOOK_ICON } from '@core/domain/value-objects/IconValue';
import { DEFAULT_ACCENT_COLOR } from '@core/domain/value-objects/Color';
import type { IconValue } from '@core/domain/value-objects/IconValue';
import type { AccentColor } from '@core/domain/value-objects/Color';

interface NewNotebookModalProps {
  isOpen: boolean;
  onClose: () => void;
  folderId?: string | null;
}

export function NewNotebookModal({ isOpen, onClose, folderId = null }: NewNotebookModalProps) {
  const navigate = useNavigate();
  const { createNotebook } = useNotebooks();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState<IconValue>(DEFAULT_NOTEBOOK_ICON);
  const [color, setColor] = useState<AccentColor>(DEFAULT_ACCENT_COLOR);
  const [error, setError] = useState<string | null>(null);

  const resetAndClose = () => {
    setName('');
    setIcon(DEFAULT_NOTEBOOK_ICON);
    setColor(DEFAULT_ACCENT_COLOR);
    setError(null);
    onClose();
  };

  const handleSubmit = async () => {
    try {
      const notebook = await createNotebook({ name, folderId, icon, color });
      resetAndClose();
      navigate(`/notebooks/${notebook.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo crear el cuaderno.');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetAndClose}
      title="Nuevo cuaderno"
      footer={
        <>
          <Button variant="ghost" onClick={resetAndClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={!name.trim()}>
            Crear cuaderno
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor="notebook-name" className="mb-1.5 block text-xs font-medium text-ink/50 dark:text-paper/50">
            Nombre
          </label>
          <input
            id="notebook-name"
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && handleSubmit()}
            placeholder="p. ej. Ideas de producto"
            className="w-full rounded-xl border border-line-light bg-white/70 px-3 py-2 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:ring-2 focus:ring-prussian-400 dark:border-line-dark dark:bg-ink-muted/60 dark:text-paper dark:placeholder:text-paper/35"
          />
          {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-ink/50 dark:text-paper/50">Icono</span>
          <GlyphPicker iconNames={NOTEBOOK_ICON_NAMES} value={icon} onChange={setIcon} />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-ink/50 dark:text-paper/50">Color</span>
          <ColorPicker value={color} onChange={setColor} />
        </div>
      </div>
    </Modal>
  );
}
