import { useMemo } from "react";
import { FilterBar } from "../features/resources/components/FilterBar";
import { Pagination } from "../features/resources/components/Pagination";
import { ResourceTable } from "../features/resources/components/ResourceTable";
import { SelectionToolbar } from "../features/resources/components/SelectionToolbar";
import { filterResources, type ResourceFilters } from "../features/resources/utils/filterResources";
import { PAGE_SIZE } from "../features/resources/utils/paginate";
import { sortResources, type ResourceSort, type SortKey } from "../features/resources/utils/sortResources";
import type { Resource } from "../features/resources/types";
import { usePagination } from "../features/resources/hooks/usePagination";

interface ResourcesPanelProps {
  resources: Resource[];
  filters: ResourceFilters;
  onFiltersChange: (key: keyof ResourceFilters, value: string | string[]) => void;
  onFiltersClear: () => void;
  sort: ResourceSort | null;
  onSort: (key: SortKey) => void;
  page: number;
  onPageChange: (page: number) => void;
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onToggleAll: (ids: string[], selectAll: boolean) => void;
  onCreateClick: () => void;
}

export function ResourcesPanel({
  resources,
  filters,
  onFiltersChange,
  onFiltersClear,
  sort,
  onSort,
  page,
  onPageChange,
  selectedIds,
  onToggle,
  onToggleAll,
  onCreateClick,
}: ResourcesPanelProps) {
  const filteredResources = useMemo(
    () => sortResources(filterResources(resources, filters), sort),
    [resources, filters, sort],
  );

  const {
    items: pagedResources,
    page: currentPage,
    pageCount,
    totalCount,
  } = usePagination(filteredResources, page, PAGE_SIZE, onPageChange);

  return (
    <section className="app__section">
      <FilterBar
        filters={filters}
        onChange={onFiltersChange}
        onClear={onFiltersClear}
        resultCount={filteredResources.length}
      />
      <SelectionToolbar selectedCount={selectedIds.size} onCreateClick={onCreateClick} />
      <ResourceTable
        resources={pagedResources}
        selectedIds={selectedIds}
        onToggle={onToggle}
        onToggleAll={onToggleAll}
        sort={sort}
        onSort={onSort}
      />
      <Pagination
        page={currentPage}
        pageCount={pageCount}
        totalCount={totalCount}
        pageSize={PAGE_SIZE}
        onPageChange={onPageChange}
      />
    </section>
  );
}
