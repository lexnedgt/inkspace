import { useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { GlassPanel } from './GlassPanel';
import { cn } from '@lib/utils/cn';

export interface DropdownMenuItem {
  key: string;
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
  danger?: boolean;
}

interface DropdownMenuProps {
  items: DropdownMenuItem[];
  children: ReactElement;
  align?: 'start' | 'end';
}

/**
 * A floating action menu anchored to its trigger element (rendered via
 * portal so it can never be clipped by a card's bounding box). Used for
 * the rename/duplicate/delete/favorite actions on Notebooks, Notes and
 * Folders. The trigger is wrapped in a plain `<span>` (rather than cloning
 * props onto an arbitrary child) so it works with any trigger element
 * without fragile ref/prop forwarding.
 */
export function DropdownMenu({ items, children, align = 'end' }: DropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const openMenu = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition({
      top: rect.bottom + 6,
      left: align === 'end' ? rect.right - 200 : rect.left,
    });
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <span
        ref={triggerRef}
        className="inline-flex"
        onClick={(event) => {
          event.stopPropagation();
          isOpen ? setIsOpen(false) : openMenu();
        }}
      >
        {children}
      </span>
      {createPortal(
        <AnimatePresence>
          {isOpen && position && (
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -2 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'fixed', top: position.top, left: position.left, width: 200 }}
              className="z-50"
              onClick={(event) => event.stopPropagation()}
            >
              <GlassPanel intensity="strong" rounded="xl" className="overflow-hidden p-1">
                {items.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      item.onSelect();
                    }}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors duration-150',
                      item.danger
                        ? 'text-rose-600 hover:bg-rose-500/10'
                        : 'text-ink/75 hover:bg-ink/6 dark:text-paper/75 dark:hover:bg-paper/10',
                    )}
                  >
                    {item.icon && (
                      <span className="flex h-4 w-4 items-center justify-center [&>svg]:h-4 [&>svg]:w-4">
                        {item.icon}
                      </span>
                    )}
                    {item.label}
                  </button>
                ))}
              </GlassPanel>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
