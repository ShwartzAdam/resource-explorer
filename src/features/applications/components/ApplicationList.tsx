import { useState } from "react";
import "./ApplicationList.css";
import { ApplicationListItem } from "./ApplicationListItem";
import { DeleteApplicationModal } from "./DeleteApplicationModal";
import type { Application } from "../types";

interface ApplicationListProps {
  applications: Application[];
  selectedApplicationId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ApplicationList({ applications, selectedApplicationId, onSelect, onDelete }: ApplicationListProps) {
  const [pendingDelete, setPendingDelete] = useState<Application | null>(null);

  return (
    <>
      <ul className="application-list">
        {applications.map((application) => (
          <ApplicationListItem
            key={application.id}
            application={application}
            isSelected={application.id === selectedApplicationId}
            onSelect={onSelect}
            onDeleteClick={setPendingDelete}
          />
        ))}
      </ul>

      {pendingDelete && (
        <DeleteApplicationModal
          application={pendingDelete}
          onCancel={() => setPendingDelete(null)}
          onConfirm={(id) => {
            onDelete(id);
            setPendingDelete(null);
          }}
        />
      )}
    </>
  );
}
