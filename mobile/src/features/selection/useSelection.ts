import { useCallback, useMemo, useState } from 'react';

/**
 * Gate 2 selection state.
 *
 * Held as a Set so membership checks while rendering a few hundred chips stay O(1),
 * and so intersecting the selection with the talk list is cheap.
 */
export function useSelection(initial: string[] = []) {
  const [ids, setIds] = useState<Set<string>>(() => new Set(initial));

  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const has = useCallback((id: string) => ids.has(id), [ids]);
  const count = useMemo(() => ids.size, [ids]);

  return { ids, toggle, has, count };
}
