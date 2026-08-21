interface ResourceTableEmptyRowProps {
  colSpan: number;
}

export function ResourceTableEmptyRow({ colSpan }: ResourceTableEmptyRowProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="resource-table__empty">
        <div className="resource-table__empty-content">
          <svg
            className="resource-table__empty-icon"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M8 11h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>No resources match the current filters.</span>
        </div>
      </td>
    </tr>
  );
}
