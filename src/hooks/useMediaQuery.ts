import { useCallback, useSyncExternalStore } from "react";

/**
 * Returns `initial` while prerendering and while hydrating, so the browser's first render
 * matches the HTML, then the real value.
 */
export function useMediaQuery(query: string, initial = false) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => initial
  );
}

export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)");

/** Use this rather than framer-motion's hook, which answers differently on the first browser render. */
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
