import { useCallback, useRef } from 'react';

const MAX_HISTORY = 60;

/**
 * A simple linear undo/redo stack of serialized canvas snapshots (JSON
 * strings). Kept independent from Fabric.js itself so it's easy to reason
 * about and test: callers push a snapshot after every discrete edit and
 * call undo()/redo() to retrieve the snapshot to restore.
 */
export function useCanvasHistory() {
  const stackRef = useRef<string[]>([]);
  const indexRef = useRef(-1);

  const push = useCallback((snapshotJSON: string) => {
    const stack = stackRef.current;
    // Discard any redo entries beyond the current point before adding the new one.
    stack.splice(indexRef.current + 1);
    stack.push(snapshotJSON);
    if (stack.length > MAX_HISTORY) {
      stack.shift();
    }
    indexRef.current = stack.length - 1;
  }, []);

  const canUndo = useCallback(() => indexRef.current > 0, []);
  const canRedo = useCallback(() => indexRef.current < stackRef.current.length - 1, []);

  const undo = useCallback((): string | null => {
    if (!canUndo()) return null;
    indexRef.current -= 1;
    return stackRef.current[indexRef.current] ?? null;
  }, [canUndo]);

  const redo = useCallback((): string | null => {
    if (!canRedo()) return null;
    indexRef.current += 1;
    return stackRef.current[indexRef.current] ?? null;
  }, [canRedo]);

  const reset = useCallback((initialSnapshotJSON: string) => {
    stackRef.current = [initialSnapshotJSON];
    indexRef.current = 0;
  }, []);

  return { push, undo, redo, canUndo, canRedo, reset };
}
