import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

/**
 * Global on/off for x-ray mode.
 *
 * This is a product feature for an engineering audience, not a debug flag: it ships
 * enabled-capable in production and its copy is user-facing.
 */
interface XrayContextValue {
  enabled: boolean;
  toggle: () => void;
}

const XrayContext = createContext<XrayContextValue | null>(null);

export function XrayProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const value = useMemo(
    () => ({ enabled, toggle: () => setEnabled((v) => !v) }),
    [enabled],
  );
  return <XrayContext.Provider value={value}>{children}</XrayContext.Provider>;
}

export function useXray(): XrayContextValue {
  const ctx = useContext(XrayContext);
  if (!ctx) throw new Error('useXray must be used inside XrayProvider');
  return ctx;
}
