import { motion } from 'framer-motion';
import { Star, FileText, PenTool, Layers, MoreHorizontal, PencilLine, Copy, Trash2 } from 'lucide-react';
import type { Note } from '@core/domain/entities/Note';
import { GlassPanel } from '@presentation/components/common/GlassPanel';
import { IconButton } from '@presentation/components/common/IconButton';
import { DropdownMenu } from '@presentation/components/common/DropdownMenu';
import { ACCENT_COLOR_STYLES } from '@lib/constants/colors';
import { formatRelativeTime } from '@lib/utils/date';
import { cn } from '@lib/utils/cn';

interface NoteCardProps {
  note: Note;
  onToggleFavorite?: () => void;
  onOpen?: () => void;
  onRename?: () => void;
  onDuplicate?: () => void;
  onTrash?: () => void;
}

const KIND_ICON = {
  text: FileText,
  drawing: PenTool,
  mixed: Layers,
} as const;

export function NoteCard({ note, onToggleFavorite, onOpen, onRename, onDuplicate, onTrash }: NoteCardProps) {
  const styles = ACCENT_COLOR_STYLES[note.color];
  const KindIcon = KIND_ICON[note.kind];
  const hasActions = onRename || onDuplicate || onTrash;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <GlassPanel
        intensity="subtle"
        rounded="xl2"
        className="group flex h-36 cursor-pointer flex-col justify-between p-4"
        onClick={onOpen}
      >
        <div className="flex items-start justify-between">
          <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg', styles.bg, styles.text)}>
            <KindIcon className="h-4 w-4" />
          </span>
          <div className="flex items-center gap-0.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            {onToggleFavorite && (
              <IconButton
                label={note.isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                size="sm"
                active={note.isFavorite}
                onClick={(event) => {
                  event.stopPropagation();
                  onToggleFavorite();
                }}
              >
                <Star className={cn('h-3.5 w-3.5', note.isFavorite && 'fill-current')} />
              </IconButton>
            )}
            {hasActions && (
              <DropdownMenu
                items={[
                  ...(onRename ? [{ key: 'rename', label: 'Renombrar', icon: <PencilLine />, onSelect: onRename }] : []),
                  ...(onDuplicate
                    ? [{ key: 'duplicate', label: 'Duplicar', icon: <Copy />, onSelect: onDuplicate }]
                    : []),
                  ...(onTrash
                    ? [{ key: 'trash', label: 'Mover a papelera', icon: <Trash2 />, danger: true, onSelect: onTrash }]
                    : []),
                ]}
              >
                <IconButton label="Más opciones" size="sm">
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </IconButton>
              </DropdownMenu>
            )}
          </div>
        </div>

        <div>
          <h4 className="truncate text-sm font-medium text-ink dark:text-paper">{note.title}</h4>
          <p className="mt-0.5 truncate text-xs text-ink/40 dark:text-paper/40">
            {formatRelativeTime(note.updatedAt)}
          </p>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
