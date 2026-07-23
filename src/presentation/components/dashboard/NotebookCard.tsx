import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Pin, MoreHorizontal, PencilLine, Copy, ImageIcon, Trash2 } from 'lucide-react';
import type { Notebook } from '@core/domain/entities/Notebook';
import { GlassPanel } from '@presentation/components/common/GlassPanel';
import { Glyph } from '@presentation/components/common/Glyph';
import { IconButton } from '@presentation/components/common/IconButton';
import { DropdownMenu } from '@presentation/components/common/DropdownMenu';
import { NotebookCoverBanner } from './NotebookCoverBanner';
import { ACCENT_COLOR_STYLES } from '@lib/constants/colors';
import { formatRelativeTime } from '@lib/utils/date';
import { cn } from '@lib/utils/cn';

interface NotebookCardProps {
  notebook: Notebook;
  noteCount: number;
  onTogglePinned: () => void;
  onRename: () => void;
  onDuplicate: () => void;
  onEditCover: () => void;
  onTrash: () => void;
}

export function NotebookCard({
  notebook,
  noteCount,
  onTogglePinned,
  onRename,
  onDuplicate,
  onEditCover,
  onTrash,
}: NotebookCardProps) {
  const navigate = useNavigate();
  const styles = ACCENT_COLOR_STYLES[notebook.color];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2 }}
    >
      <GlassPanel
        intensity="subtle"
        rounded="xl2"
        className="group relative flex h-44 cursor-pointer flex-col overflow-hidden transition-shadow duration-200 hover:shadow-glass"
        onClick={() => navigate(`/notebooks/${notebook.id}`)}
      >
        <NotebookCoverBanner cover={notebook.cover} className="h-12 w-full shrink-0" />

        <div className="flex flex-1 flex-col justify-between p-4 pt-3">
          <div className="flex items-start justify-between">
            <span
              className={cn(
                '-mt-7 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-paper-soft text-lg shadow-soft [&>svg]:h-5 [&>svg]:w-5 dark:border-ink-soft',
                styles.bg,
                styles.text,
              )}
            >
              <Glyph value={notebook.icon} />
            </span>

            <div className="flex items-center gap-0.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
              <IconButton
                label={notebook.isPinned ? 'Desfijar' : 'Fijar'}
                size="sm"
                active={notebook.isPinned}
                onClick={(event) => {
                  event.stopPropagation();
                  onTogglePinned();
                }}
              >
                <Pin className="h-3.5 w-3.5" />
              </IconButton>
              <DropdownMenu
                items={[
                  { key: 'rename', label: 'Renombrar', icon: <PencilLine />, onSelect: onRename },
                  { key: 'duplicate', label: 'Duplicar', icon: <Copy />, onSelect: onDuplicate },
                  { key: 'cover', label: 'Editar portada', icon: <ImageIcon />, onSelect: onEditCover },
                  { key: 'trash', label: 'Mover a papelera', icon: <Trash2 />, danger: true, onSelect: onTrash },
                ]}
              >
                <IconButton label="Más opciones" size="sm">
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </IconButton>
              </DropdownMenu>
            </div>
          </div>

          <div>
            <h3 className="truncate font-display text-base font-medium text-ink dark:text-paper">
              {notebook.name}
            </h3>
            <p className="mt-0.5 text-xs text-ink/45 dark:text-paper/45">
              {noteCount} {noteCount === 1 ? 'nota' : 'notas'} · {formatRelativeTime(notebook.updatedAt)}
            </p>
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
