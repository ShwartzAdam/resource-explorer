import "./FilterBar.css";
import { Select } from "../../../shared/components/Select";
import type { ResourceFilters } from "../utils/filterResources";
import { CRITICALITIES, ENVIRONMENTS, PROVIDERS } from "../types";

function toOptions(values: readonly string[]) {
  return values.map((value) => ({ value, label: value }));
}

interface FilterBarProps {
  filters: ResourceFilters;
  onChange: (key: keyof ResourceFilters, value: string | string[]) => void;
  onClear: () => void;
  resultCount: number;
}

export function FilterBar({ filters, onChange, onClear, resultCount }: FilterBarProps) {
  const hasActiveFilters =
    filters.query !== "" || filters.provider.length > 0 || filters.environment.length > 0 || filters.criticality.length > 0;

  return (
    <div className="filter-bar">
      <input
        className="filter-bar__search"
        type="search"
        placeholder="Search resources by name…"
        value={filters.query}
        onChange={(event) => onChange("query", event.target.value)}
        aria-label="Search resources by name"
      />

      <Select
        values={filters.provider}
        options={toOptions(PROVIDERS)}
        placeholder="All providers"
        onChange={(values) => onChange("provider", values)}
        ariaLabel="Filter by provider"
      />

      <Select
        values={filters.environment}
        options={toOptions(ENVIRONMENTS)}
        placeholder="All environments"
        onChange={(values) => onChange("environment", values)}
        ariaLabel="Filter by environment"
      />

      <Select
        values={filters.criticality}
        options={toOptions(CRITICALITIES)}
        placeholder="All criticalities"
        onChange={(values) => onChange("criticality", values)}
        ariaLabel="Filter by criticality"
      />

      <span className="filter-bar__count">{resultCount} resources</span>

      <button type="button" className="filter-bar__clear" onClick={onClear} disabled={!hasActiveFilters}>
        Clear all filters
      </button>
    </div>
  );
}
