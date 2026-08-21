import type { Application } from "../types";

interface ApplicationListItemProps {
  application: Application;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDeleteClick: (application: Application) => void;
}

export function ApplicationListItem({ application, isSelected, onSelect, onDeleteClick }: ApplicationListItemProps) {
  return (
    <li className="application-list__item-wrapper">
      <button
        type="button"
        className={`application-list__item${isSelected ? " application-list__item--selected" : ""}`}
        onClick={() => onSelect(application.id)}
        aria-pressed={isSelected}
      >
        <span className="application-list__name" title={application.name}>
          {application.name}
        </span>
        <span className="application-list__description" title={application.description}>
          {application.description}
        </span>
      </button>
      <button
        type="button"
        className="application-list__delete"
        aria-label={`Delete ${application.name}`}
        onClick={(event) => {
          event.stopPropagation();
          onDeleteClick(application);
        }}
      >
        ×
      </button>
    </li>
  );
}
