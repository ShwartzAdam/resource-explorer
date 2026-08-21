import { useCallback, useMemo } from "react";
import { useUrlState } from "../shared/hooks/useUrlState";
import { EMPTY_FILTERS, type ResourceFilters } from "../features/resources/utils/filterResources";
import type { ResourceSort, SortKey } from "../features/resources/utils/sortResources";
import { CRITICALITIES, ENVIRONMENTS, PROVIDERS } from "../features/resources/types";

export type Tab = "resources" | "applications";
const DEFAULT_TAB: Tab = "resources";
const APPLICATIONS_TAB: Tab = "applications";

const SORT_KEYS: SortKey[] = ["name", "type", "provider", "environment", "criticality", "openIssues"];

// The URL's query-string scheme: one place naming every param key, so a
// rename can't drift out of sync across the getters/setters below.
const PARAM = {
  provider: "provider",
  environment: "environment",
  criticality: "criticality",
  app: "app",
  tab: "tab",
  sort: "sort",
  dir: "dir",
  page: "page",
} as const;

const FILTER_PARAM: Record<keyof ResourceFilters, string> = {
  query: "q",
  provider: PARAM.provider,
  environment: PARAM.environment,
  criticality: PARAM.criticality,
};

function parseSortKey(value: string | null): SortKey | null {
  return SORT_KEYS.includes(value as SortKey) ? (value as SortKey) : null;
}

// Filter values are comma-separated in the URL (e.g. ?provider=AWS,GCP); an
// empty/absent param means "no filter", not "filter to nothing".
function parseEnumListParam<T extends string>(value: string | null, allowed: readonly T[]): T[] {
  if (!value) return [];
  return value.split(",").filter((entry): entry is T => allowed.includes(entry as T));
}

function serializeList(values: string[]): string | null {
  return values.length > 0 ? values.join(",") : null;
}

function parsePage(value: string | null): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

// Owns the URL's query-string scheme (key names, the "query" -> "q" rename,
// casting raw strings to ResourceFilters members) so callers work with
// filters, sort, page, the active tab, and a selected Application id, never
// with URLSearchParams directly. Changing a filter resets the page to 1.
export function useResourceQueryState() {
  const { params, setParam, setParams } = useUrlState();

  const queryParam = params.get(FILTER_PARAM.query) ?? EMPTY_FILTERS.query;
  const providerParam = parseEnumListParam(params.get(FILTER_PARAM.provider), PROVIDERS);
  const environmentParam = parseEnumListParam(params.get(FILTER_PARAM.environment), ENVIRONMENTS);
  const criticalityParam = parseEnumListParam(params.get(FILTER_PARAM.criticality), CRITICALITIES);
  const selectedApplicationId = params.get(PARAM.app);
  const tab: Tab = params.get(PARAM.tab) === APPLICATIONS_TAB ? APPLICATIONS_TAB : DEFAULT_TAB;

  const sortKey = parseSortKey(params.get(PARAM.sort));
  const sortDirection = params.get(PARAM.dir) === "desc" ? "desc" : "asc";
  const sort: ResourceSort | null = sortKey && { key: sortKey, direction: sortDirection };

  const page = parsePage(params.get(PARAM.page));

  const filters: ResourceFilters = useMemo(
    () => ({
      query: queryParam,
      provider: providerParam,
      environment: environmentParam,
      criticality: criticalityParam,
    }),
    [queryParam, providerParam, environmentParam, criticalityParam],
  );

  const setFilter = useCallback(
    (key: keyof ResourceFilters, value: string | string[]) => {
      const paramValue = key === "query" ? (value as string) || null : serializeList(value as string[]);
      setParams([
        [FILTER_PARAM[key], paramValue],
        [PARAM.page, null],
      ]);
    },
    [setParams],
  );

  const clearFilters = useCallback(() => {
    setParams([
      [FILTER_PARAM.query, null],
      [FILTER_PARAM.provider, null],
      [FILTER_PARAM.environment, null],
      [FILTER_PARAM.criticality, null],
      [PARAM.page, null],
    ]);
  }, [setParams]);

  const selectApplication = useCallback((id: string) => setParam(PARAM.app, id), [setParam]);

  const setTab = useCallback(
    (nextTab: Tab) => setParam(PARAM.tab, nextTab === DEFAULT_TAB ? null : nextTab),
    [setParam],
  );

  const setSort = useCallback(
    (key: SortKey) => {
      if (sortKey === key) {
        setParams([
          [PARAM.dir, sortDirection === "asc" ? "desc" : "asc"],
          [PARAM.page, null],
        ]);
      } else {
        setParams([
          [PARAM.sort, key],
          [PARAM.dir, "asc"],
          [PARAM.page, null],
        ]);
      }
    },
    [sortKey, sortDirection, setParams],
  );

  const setPage = useCallback(
    (nextPage: number) => setParam(PARAM.page, nextPage <= 1 ? null : String(nextPage)),
    [setParam],
  );

  return {
    filters: { value: filters, set: setFilter, clear: clearFilters },
    tab: { value: tab, set: setTab },
    sort: { value: sort, set: setSort },
    page: { value: page, set: setPage },
    activeApplication: { value: selectedApplicationId, set: selectApplication },
  };
}
