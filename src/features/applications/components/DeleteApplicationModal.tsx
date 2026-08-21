import { Modal } from "../../../shared/components/Modal";
import { pluralize } from "../../../shared/pluralize";
import type { Application } from "../types";

interface DeleteApplicationModalProps {
  application: Application;
  onCancel: () => void;
  onConfirm: (id: string) => void;
}

export function DeleteApplicationModal({ application, onCancel, onConfirm }: DeleteApplicationModalProps) {
  return (
    <Modal
      title="Delete Application"
      onClose={onCancel}
      secondaryAction={{ label: "Cancel", onClick: onCancel }}
      primaryAction={{
        label: "Delete Application",
        tone: "danger",
        onClick: () => onConfirm(application.id),
      }}
    >
      <div className="application-list__confirm-body">
        <span className="application-list__confirm-icon" aria-hidden="true">
          !
        </span>
        <div>
          <p className="application-list__confirm-text">
            Delete <strong>{application.name}</strong>?
          </p>
          <p className="application-list__confirm-subtext">
            Ungroups {application.resourceIds.length} {pluralize(application.resourceIds.length, "resource")} —
            the resources themselves aren't affected. This can't be undone.
          </p>
        </div>
      </div>
    </Modal>
  );
}
