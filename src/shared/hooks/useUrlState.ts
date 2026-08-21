import { useCallback, useSyncExternalStore } from "react";

// Minimal URLSearchParams sync, no router dependency: search/filter state and
// the selected Application id are shareable + refresh-safe via the URL,
// while history.replaceState keeps filtering from spamming browser history.
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function getSnapshot() {
  return window.location.search;
}

export function useUrlState() {
  const search = useSyncExternalStore(subscribe, getSnapshot, () => "");
  const params = new URLSearchParams(search);

  const setParams = useCallback((entries: [key: string, value: string | null][]) => {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of entries) {
      if (value === null || value === "") {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    const query = next.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);

  const setParam = useCallback(
    (key: string, value: string | null) => setParams([[key, value]]),
    [setParams],
  );

  return { params, setParam, setParams };
}
