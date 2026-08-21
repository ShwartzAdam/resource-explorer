import type { Criticality, Environment, Provider, Resource } from "../types";

export interface ResourceFilters {
  query: string;
  provider: Provider[];
  environment: Environment[];
  criticality: Criticality[];
}

export const EMPTY_FILTERS: ResourceFilters = {
  query: "",
  provider: [],
  environment: [],
  criticality: [],
};

// An empty list means "no filter applied" (matches everything), not "matches nothing".
function matchesList<T>(list: T[], value: T): boolean {
  return list.length === 0 || list.includes(value);
}

export function filterResources(resources: Resource[], filters: ResourceFilters): Resource[] {
  const query = filters.query.trim().toLowerCase();

  return resources.filter((resource) => {
    if (query && !resource.name.toLowerCase().includes(query)) return false;
    if (!matchesList(filters.provider, resource.provider)) return false;
    if (!matchesList(filters.environment, resource.environment)) return false;
    if (!matchesList(filters.criticality, resource.criticality)) return false;
    return true;
  });
}
