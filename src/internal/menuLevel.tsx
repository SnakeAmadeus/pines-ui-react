import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

/**
 * Per-level alignment for menu components: when any item on a menu level has
 * a left adornment (check, radio dot, or icon), every item on that level can
 * inset its text so all labels start at the same x; levels without
 * adornments stay flush.
 */

interface LevelContextValue {
  hasAdornment: boolean;
  registerAdornment: (id: string, has: boolean) => void;
  unregisterAdornment: (id: string) => void;
}

const LevelContext = createContext<LevelContextValue | null>(null);

export function LevelProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<ReadonlySet<string>>(new Set());

  const value = useMemo<LevelContextValue>(
    () => ({
      hasAdornment: ids.size > 0,
      registerAdornment: (id, has) =>
        setIds((cur) => {
          if (cur.has(id) === has) return cur;
          const next = new Set(cur);
          if (has) next.add(id);
          else next.delete(id);
          return next;
        }),
      unregisterAdornment: (id) =>
        setIds((cur) => {
          if (!cur.has(id)) return cur;
          const next = new Set(cur);
          next.delete(id);
          return next;
        }),
    }),
    [ids],
  );

  return <LevelContext.Provider value={value}>{children}</LevelContext.Provider>;
}

/** Items call this with whether they carry a left adornment. */
export function useRegisterAdornment(has: boolean) {
  const id = useId();
  const level = useContext(LevelContext);
  useEffect(() => {
    level?.registerAdornment(id, has);
    return () => level?.unregisterAdornment(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, has]);
  return level?.hasAdornment ?? false;
}

/** Non-item rows (labels, submenu rows) just follow the level's inset. */
export function useLevelInset() {
  return useContext(LevelContext)?.hasAdornment ?? false;
}

/** Builds the inline CSS-variable style for custom hover colors. */
export function hoverVars(varBase: string, hoverBgColor?: string, hoverTextColor?: string) {
  return {
    ...(hoverBgColor ? { [`${varBase}-bg`]: hoverBgColor } : null),
    ...(hoverTextColor ? { [`${varBase}-text`]: hoverTextColor } : null),
  } as Record<string, string>;
}
