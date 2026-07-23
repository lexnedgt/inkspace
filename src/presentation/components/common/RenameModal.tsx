import { useEffect, useState } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';

interface RenameModalProps {
  isOpen: boolean;
  title: string;
  initialValue: string;
  onClose: () => void;
  onConfirm: (value: string) => void;
}

/** Generic rename dialog reused for Folders, Notebooks and Notes. */
export function RenameModal({ isOpen, title, initialValue, onClose, onConfirm }: RenameModalProps) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    if (isOpen) setValue(initialValue);
  }, [isOpen, initialValue]);

  const handleConfirm = () => {
    if (!value.trim()) return;
    onConfirm(value.trim());
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleConfirm} disabled={!value.trim()}>
            Guardar
          </Button>
        </>
      }
    >
      <input
        autoFocus
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => event.key === 'Enter' && handleConfirm()}
        className="w-full rounded-xl border border-line-light bg-white/70 px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-prussian-400 dark:border-line-dark dark:bg-ink-muted/60 dark:text-paper"
      />
    </Modal>
  );
}
