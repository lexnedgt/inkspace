/**
 * Curated set of Lucide icon names offered by the Icon Picker for Folders
 * and Notebooks. Keeping this list explicit (rather than exposing all of
 * Lucide) keeps the picker fast and visually coherent.
 */
export const NOTEBOOK_ICON_NAMES = [
  'BookOpen',
  'NotebookPen',
  'NotebookText',
  'Notebook',
  'PenLine',
  'Feather',
  'Sparkles',
  'GraduationCap',
  'Briefcase',
  'Heart',
  'Star',
  'Lightbulb',
  'Music',
  'Plane',
  'Home',
  'Coffee',
  'Palette',
  'Camera',
  'Code2',
  'Dumbbell',
  'Leaf',
  'Mountain',
  'Rocket',
  'ShoppingBag',
] as const;

export const FOLDER_ICON_NAMES = [
  'Folder',
  'FolderOpen',
  'FolderHeart',
  'FolderKanban',
  'Archive',
  'Bookmark',
  'Tag',
  'Layers',
  'Compass',
  'Target',
  'Users',
  'Building2',
] as const;

/**
 * Curated emoji shortlist for the Emoji Picker. Grouped so the UI can
 * render simple category tabs without a heavy emoji-data dependency.
 */
export const EMOJI_GROUPS: { label: string; emojis: string[] }[] = [
  {
    label: 'Frecuentes',
    emojis: ['📓', '📔', '📕', '📗', '📘', '📙', '📝', '✍️', '🗒️', '📒'],
  },
  {
    label: 'Ideas',
    emojis: ['💡', '✨', '🎯', '🚀', '🔥', '⭐️', '🧠', '📌', '🔖', '🗂️'],
  },
  {
    label: 'Vida',
    emojis: ['🏡', '🌿', '☕️', '🎵', '🎨', '🏋️', '✈️', '📚', '💼', '❤️'],
  },
  {
    label: 'Naturaleza',
    emojis: ['🌸', '🌙', '☀️', '🌊', '🍃', '🍂', '🌵', '🦋', '🐚', '⛰️'],
  },
];
