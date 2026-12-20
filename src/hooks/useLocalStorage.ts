import { useCallback, useEffect, useState } from 'react';
import { readJSON, writeJSON, removeKey, STORAGE_EVENT, STORAGE_PREFIX, type StorageKey } from '../lib/storage';

/** State yang tersinkron dengan localStorage dan ikut ter-reset saat "Hapus semua data". */
export function useLocalStorage<T>(key: StorageKey, fallback: T) {
  const [value, setValue] = useState<T>(() => readJSON(key, fallback));

  useEffect(() => {
    const sync = (e: Event) => {
      const detail = (e as CustomEvent<{ key: string | null }>).detail;
      if (!detail || detail.key === null || detail.key === key) setValue(readJSON(key, fallback));
    };
    const syncOther = (e: StorageEvent) => {
      if (e.key === null || e.key === STORAGE_PREFIX + key) setValue(readJSON(key, fallback));
    };
    window.addEventListener(STORAGE_EVENT, sync);
    window.addEventListener('storage', syncOther);
    return () => {
      window.removeEventListener(STORAGE_EVENT, sync);
      window.removeEventListener('storage', syncOther);
    };
    // fallback sengaja tidak dimasukkan agar tidak berulang
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
        writeJSON(key, resolved);
        return resolved;
      });
    },
    [key],
  );

  const reset = useCallback(() => {
    removeKey(key);
    setValue(fallback);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, update, reset] as const;
}
