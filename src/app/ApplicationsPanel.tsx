import { useMemo } from "react";
import "./ApplicationsPanel.css";
import { ApplicationGraph } from "../features/applications/components/ApplicationGraph";
import { ApplicationList } from "../features/applications/components/ApplicationList";
import { ApplicationListEmptyState } from "../features/applications/components/ApplicationListEmptyState";
import type { Application } from "../features/applications/types";
import type { Resource } from "../features/resources/types";

interface ApplicationsPanelProps {
  applications: Application[];
  selectedApplicationId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onBrowseResources: () => void;
  resources: Resource[];
}

export function ApplicationsPanel({
  applications,
  selectedApplicationId,
  onSelect,
  onDelete,
  onBrowseResources,
  resources,
}: ApplicationsPanelProps) {
  const selectedApplication = useMemo(
    () => applications.find((application) => application.id === selectedApplicationId) ?? null,
    [applications, selectedApplicationId],
  );

  if (applications.length === 0) {
    return (
      <section className="app__section">
        <ApplicationListEmptyState onBrowseResources={onBrowseResources} />
      </section>
    );
  }

  return (
    <section className="app__section applications-panel">
      <div className="applications-panel__sidebar">
        <ApplicationList
          applications={applications}
          selectedApplicationId={selectedApplicationId}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      </div>
      <div className="applications-panel__detail">
        {selectedApplication ? (
          <ApplicationGraph application={selectedApplication} resources={resources} />
        ) : (
          <p className="applications-panel__placeholder">Select an Application to view its graph.</p>
        )}
      </div>
    </section>
  );
}
