import { useState, type FormEvent } from "react";
import { Badge } from "../../../shared/components/Badge";
import { Modal } from "../../../shared/components/Modal";
import { pluralize } from "../../../shared/pluralize";
import "./CreateApplicationModal.css";
import type { Resource } from "../../resources/types";

interface CreateApplicationModalProps {
  selectedResources: Resource[];
  onClose: () => void;
  onCreate: (name: string, description: string) => void;
}

const APPLICATION_NAME_MAX_LENGTH = 80;
const APPLICATION_DESCRIPTION_MAX_LENGTH = 200;

export function CreateApplicationModal({ selectedResources, onClose, onCreate }: CreateApplicationModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const canCreate =
    name.trim().length > 0 &&
    name.length <= APPLICATION_NAME_MAX_LENGTH &&
    description.length <= APPLICATION_DESCRIPTION_MAX_LENGTH &&
    selectedResources.length > 0;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canCreate) return;
    onCreate(name.trim(), description);
  }

  return (
    <Modal
      title="Create Application"
      onClose={onClose}
      onSubmit={handleSubmit}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
      primaryAction={{ label: "Create", disabled: !canCreate }}
    >
      <div className="create-application-modal">
        <div className="create-application-modal__field">
          <label htmlFor="application-name">Application name</label>
          <textarea
            id="application-name"
            rows={2}
            className="create-application-modal__textarea"
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Payments API"
            maxLength={APPLICATION_NAME_MAX_LENGTH}
          />
        </div>

        <div className="create-application-modal__field">
          <label htmlFor="application-description">Description (optional)</label>
          <textarea
            id="application-description"
            rows={4}
            className="create-application-modal__textarea"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What does this application do?"
            maxLength={APPLICATION_DESCRIPTION_MAX_LENGTH}
          />
        </div>

        <div className="create-application-modal__field">
          <span className="create-application-modal__label">
            {selectedResources.length} {pluralize(selectedResources.length, "resource")} selected
          </span>
          <ul className="create-application-modal__resources">
            {selectedResources.map((resource) => (
              <li key={resource.id} className="create-application-modal__resource">
                <span className="create-application-modal__resource-name">{resource.name}</span>
                <Badge tone={{ kind: "provider", value: resource.provider }}>{resource.provider}</Badge>
                <Badge tone={{ kind: "criticality", value: resource.criticality }}>
                  {resource.criticality}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}
