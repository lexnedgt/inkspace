import { useEffect, useRef, useState, useCallback } from 'react';

export type AutosaveStatus = 'idle' | 'saving' | 'saved';

/**
 * Debounces an arbitrary async save function. Callers report a new value
 * via `notifyChange`; after `delayMs` of inactivity the latest value is
 * persisted. Exposes a status so the UI can show "Guardando…" / "Guardado".
 */
export function useAutosave<T>(save: (value: T) => Promise<void>, delayMs = 700) {
  const [status, setStatus] = useState<AutosaveStatus>('idle');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestValueRef = useRef<T | null>(null);
  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const notifyChange = useCallback(
    (value: T) => {
      latestValueRef.current = value;
      setStatus('saving');
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(async () => {
        if (latestValueRef.current === null) return;
        await saveRef.current(latestValueRef.current);
        setStatus('saved');
      }, delayMs);
    },
    [delayMs],
  );

  const flush = useCallback(async () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (latestValueRef.current === null) return;
    await saveRef.current(latestValueRef.current);
    setStatus('saved');
  }, []);

  return { status, notifyChange, flush };
}
