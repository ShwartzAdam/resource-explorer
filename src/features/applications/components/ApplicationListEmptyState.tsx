interface ApplicationListEmptyStateProps {
  onBrowseResources: () => void;
}

export function ApplicationListEmptyState({ onBrowseResources }: ApplicationListEmptyStateProps) {
  return (
    <div className="application-list__empty">
      <svg
        className="application-list__empty-icon"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 14v7M13.5 17.5h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <p className="application-list__empty-title">No Applications yet</p>
      <p className="application-list__empty-subtext">
        Select a few resources and group them into a named Application.
      </p>
      <button type="button" className="application-list__empty-action" onClick={onBrowseResources}>
        Browse Resources
      </button>
    </div>
  );
}
