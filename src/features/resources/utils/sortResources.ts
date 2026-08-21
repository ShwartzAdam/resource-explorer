import type { Resource } from "../types";

export type SortKey = "name" | "type" | "provider" | "environment" | "criticality" | "openIssues";
export type SortDirection = "asc" | "desc";

export interface ResourceSort {
  key: SortKey;
  direction: SortDirection;
}

// Criticality sorts by severity, not alphabetically.
const CRITICALITY_RANK: Record<Resource["criticality"], number> = {
  low: 0,
  medium: 1,
  high: 2,
  critical: 3,
};

function compareAscending(a: Resource, b: Resource, key: SortKey): number {
  if (key === "openIssues") return a.openIssues - b.openIssues;
  if (key === "criticality") return CRITICALITY_RANK[a.criticality] - CRITICALITY_RANK[b.criticality];
  return a[key].localeCompare(b[key]);
}

export function sortResources(resources: Resource[], sort: ResourceSort | null): Resource[] {
  if (sort === null) return resources;
  const sorted = [...resources].sort((a, b) => compareAscending(a, b, sort.key));
  return sort.direction === "asc" ? sorted : sorted.reverse();
}
