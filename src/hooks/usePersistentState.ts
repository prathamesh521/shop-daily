import { useEffect, useState } from 'react';

/** useState that is saved to localStorage and survives a page reload. */
export function usePersistentState<T>(key: string, initial: T) {
  const storageKey = `almirah.${key}`;

  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      // Storage is full or blocked. The app still works until the tab closes.
    }
  }, [storageKey, value]);

  return [value, setValue] as const;
}
