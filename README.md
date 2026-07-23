# InkSpace

Una PWA premium para notas, cuadernos e ideas.

**Fase 1** entregó la base: navegación, organización (carpetas/cuadernos/notas), temas,
persistencia local e instalabilidad PWA.

**Fase 2** (esta) añade el núcleo funcional sobre esa misma arquitectura, sin modificarla:

- Editor de texto enriquecido (TipTap): encabezados, negrita, cursiva, subrayado, tachado,
  resaltado, listas, checklists, tablas, imágenes, enlaces, separadores, bloques de código y citas.
- Lienzo de dibujo (Fabric.js): bolígrafo, lápiz, marcador, borrador, selector, regla
  (con snapping a 15°), figuras automáticas (rectángulo/círculo/línea/triángulo),
  deshacer/rehacer, zoom, paleta de colores + HEX + RGB, grosor y opacidad del trazo,
  suavizado, y 8 plantillas de fondo (blanca, rayada, cuadriculada, punteada, Cornell,
  planner, ingeniería, matemática).
- Notas y dibujos ilimitados, con autoguardado debounced en IndexedDB (con *flush* al
  salir de la nota, para no perder la última pulsación).
- Carpetas y subcarpetas ilimitadas, con menú de acciones (renombrar, duplicar, eliminar,
  nueva subcarpeta) y arrastrar-para-reordenar (Framer Motion `Reorder`) en cada nivel.
- Cuadernos y notas: renombrar, duplicar, papelera, favoritos (notas) y fijar (cuadernos),
  también con arrastrar-para-reordenar.
- Portadas editables de cuaderno: color plano, patrón texturizado o imagen por URL.
- Todos los menús/modales/popovers animados con Framer Motion (entrada y salida).

## Puesta en marcha

```bash
npm install
npm run dev
```

```bash
npm run build      # build de producción (type-check + vite build)
npm run preview    # sirve el build de producción localmente
npm run lint       # ESLint, sin warnings permitidos
npm run typecheck  # solo verificación de tipos
```

> Nota: este proyecto se ha desarrollado y revisado sin acceso a red para ejecutar
> `npm install`, por lo que no ha podido compilarse/ejecutarse end-to-end en este entorno.
> Se ha hecho una revisión manual exhaustiva (incluyendo `tsc` para detectar errores reales
> más allá del ruido de módulos ausentes). Ejecuta `npm run typecheck` y `npm run lint` nada
> más instalar, por si algo se escapó.

## Arquitectura

```
src/
├── core/
│   ├── domain/            # Entidades + value objects + interfaces de repositorio
│   │   ├── entities/       Note, Notebook, Folder
│   │   ├── value-objects/  AccentColor, IconValue, NotebookCover, CanvasTemplate, NoteContent
│   │   └── repositories/   INoteRepository, INotebookRepository, IFolderRepository
│   ├── application/
│   │   └── services/       NoteService, NotebookService, FolderService
│   └── infrastructure/
│       ├── db/              InkSpaceDB (Dexie)
│       ├── repositories/     Dexie*Repository
│       └── container.ts      composition root
├── presentation/
│   ├── contexts/            ThemeContext, UIContext
│   ├── hooks/                useTheme, useUI, useFolders, useNotebooks, useNotes, useAutosave…
│   ├── components/
│   │   ├── common/            GlassPanel, Button, IconButton, Modal, DropdownMenu, RenameModal…
│   │   ├── layout/             Sidebar, TopBar, FolderTree(Item), MainLayout, AmbientBackdrop
│   │   ├── dashboard/          Notebook/Note grids & cards, covers, creation modals
│   │   ├── editor/             TipTapEditor, EditorToolbar, tiptapExtensions
│   │   └── canvas/             DrawingCanvas (Fabric.js), CanvasToolbar, CanvasColorPicker…
│   └── pages/                 Dashboard, Notebook, NoteEditor, Folder, Pinned, Favorites, Trash, Settings
├── routes/AppRouter.tsx
└── lib/                      utilidades (cn, id, date, color, richText) y constantes
```

The domain layer still knows nothing about React, Dexie, TipTap or Fabric.js — `NoteContent`
is a plain discriminated union (`TextNoteContent | DrawingNoteContent`), and the editor/canvas
components each own their respective third-party library entirely within
`presentation/components/editor` and `presentation/components/canvas`.

## Sistema de diseño — "Liquid Glass"

- **Paleta**: papel cálido (`paper`), tinta profunda (`ink`), azul prusia (`prussian`) como
  acento principal y oro apagado (`gold`) como acento secundario.
- **Tipografía**: Fraunces (serif editorial) para títulos, Inter para UI.
- **Superficies**: todas construidas sobre `GlassPanel`.
- **Elemento firma**: `AmbientBackdrop`, manchas de tinta difuminadas a la deriva.
- **Editor de notas inmersivo**: al abrir una nota, `MainLayout` oculta el sidebar/topbar y
  cede toda la pantalla a `NoteEditorPage`, que aporta su propia barra de progreso/guardado.

## Persistencia

Dexie + IndexedDB (`InkSpaceDB`). El contenido de cada nota (documento TipTap o lienzo
Fabric.js serializado) se guarda como JSON en el campo `content`, con autoguardado
debounced (~700 ms) y sin pérdida de datos al recargar ni al navegar fuera de la nota.

## PWA

Configurada con `vite-plugin-pwa` (manifest + service worker con `autoUpdate`). Instalable en
iPad, iPhone (Safari → Compartir → Añadir a pantalla de inicio) y escritorio (Chrome/Edge →
icono de instalación en la barra de direcciones).

## Responsive

- **Escritorio**: sidebar fija + topbar + grid de 3–4 columnas; editor inmersivo a pantalla completa.
- **iPad**: mismo layout, grid de 2–3 columnas; el lienzo de dibujo responde a Apple Pencil
  (presión no soportada por Fabric.js de forma nativa, pero sí el trazo continuo por puntero).
- **iPhone**: sidebar se convierte en drawer superpuesto (con scrim), grid de 1 columna.

## Qué se simplificó a propósito en esta fase

- El **borrador** funciona marcando los trazos con `globalCompositeOperation: destination-out`
  (técnica estándar en Fabric.js) en vez de recortar geométricamente los trazos existentes.
- La **regla** funciona como una herramienta de línea recta con snapping a pasos de 15°,
  en vez de un objeto-regla físico persistente arrastrable por el lienzo.
- Las plantillas de fondo (rayada, cuadriculada, Cornell, planner, etc.) se generan con CSS
  puro (nunca se guardan como píxeles), así que cambiar de plantilla es instantáneo y
  funciona automáticamente en modo oscuro.
- El OCR y las funciones de IA siguen sin implementarse (fuera de alcance de esta fase).

