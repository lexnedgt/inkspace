import { type ReactNode, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { GlassPanel } from './GlassPanel';
import { IconButton } from './IconButton';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * A centered, glassy modal dialog rendered via portal. Handles Escape-to-close
 * and locks body scroll while open.
 */
export function Modal({ isOpen, onClose, title, children, footer }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/30 backdrop-blur-sm dark:bg-black/50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative w-full max-w-md"
          >
            <GlassPanel intensity="strong" rounded="xl3" className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 id="modal-title" className="font-display text-lg font-medium text-ink dark:text-paper">
                  {title}
                </h2>
                <IconButton label="Cerrar" size="sm" onClick={onClose}>
                  <X className="h-4 w-4" />
                </IconButton>
              </div>

              <div className="text-ink/80 dark:text-paper/80">{children}</div>

              {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
            </GlassPanel>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
