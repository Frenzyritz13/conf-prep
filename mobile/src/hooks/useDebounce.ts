import { useEffect, useState } from 'react';

/**
 * Debounces a rapidly-changing value. Used on the conference name search so we
 * issue one search request per pause rather than one per keystroke.
 */
export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(t);
  }, [value, delayMs]);

  return debounced;
}
