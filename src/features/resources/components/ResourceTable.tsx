import { useEffect, useRef } from "react";
import "./ResourceTable.css";
import { ResourceTableEmptyRow } from "./ResourceTableEmptyRow";
import { ResourceTableRow } from "./ResourceTableRow";
import { SortIcon } from "./SortIcon";
import type { ResourceSort, SortKey } from "../utils/sortResources";
import type { Resource } from "../types";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "name", label: "Name" },
  { key: "type", label: "Type" },
  { key: "provider", label: "Provider" },
  { key: "environment", label: "Environment" },
  { key: "criticality", label: "Criticality" },
  { key: "openIssues", label: "Open issues" },
];

interface ResourceTableProps {
  resources: Resource[];
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onToggleAll: (ids: string[], selectAll: boolean) => void;
  sort: ResourceSort | null;
  onSort: (key: SortKey) => void;
}

export function ResourceTable({
  resources,
  selectedIds,
  onToggle,
  onToggleAll,
  sort,
  onSort,
}: ResourceTableProps) {
  const visibleIds = resources.map((resource) => resource.id);
  const selectedVisibleCount = visibleIds.filter((id) => selectedIds.has(id)).length;
  const allVisibleSelected = visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;
  const someVisibleSelected = selectedVisibleCount > 0 && !allVisibleSelected;

  const selectAllRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someVisibleSelected;
    }
  }, [someVisibleSelected]);

  return (
    <div className="resource-table">
      <table>
        <colgroup>
          <col className="resource-table__col-checkbox" />
          <col className="resource-table__col-name" />
          <col className="resource-table__col-type" />
          <col className="resource-table__col-provider" />
          <col className="resource-table__col-environment" />
          <col className="resource-table__col-criticality" />
          <col className="resource-table__col-open-issues" />
        </colgroup>
        <thead>
          <tr>
            <th className="resource-table__checkbox-cell">
              <input
                ref={selectAllRef}
                type="checkbox"
                checked={allVisibleSelected}
                onChange={(event) => onToggleAll(visibleIds, event.target.checked)}
                aria-label={`Select all ${visibleIds.length} resources on this page`}
                title={`Selects all ${visibleIds.length} resources on this page`}
              />
            </th>
            {COLUMNS.map((column) => {
              const activeDirection = sort && sort.key === column.key ? sort.direction : null;
              return (
                <th
                  key={column.key}
                  className={column.key === "name" ? "resource-table__name-cell" : undefined}
                  aria-sort={activeDirection === "asc" ? "ascending" : activeDirection === "desc" ? "descending" : "none"}
                >
                  <button
                    type="button"
                    className={`resource-table__sort-button${activeDirection ? " resource-table__sort-button--active" : ""}`}
                    onClick={() => onSort(column.key)}
                  >
                    {column.label}
                    <span className="resource-table__sort-arrow" aria-hidden="true">
                      <SortIcon direction={activeDirection} />
                    </span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {resources.map((resource) => (
            <ResourceTableRow
              key={resource.id}
              resource={resource}
              selected={selectedIds.has(resource.id)}
              onToggle={onToggle}
            />
          ))}
          {resources.length === 0 && <ResourceTableEmptyRow colSpan={COLUMNS.length + 1} />}
        </tbody>
      </table>
    </div>
  );
}
