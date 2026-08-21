import "./SelectionToolbar.css";
import { pluralize } from "../../../shared/pluralize";

interface SelectionToolbarProps {
  selectedCount: number;
  onCreateClick: () => void;
}

// Always mounted (unlike the form it replaced) so selecting/deselecting
// resources never shifts the layout below it — only the count and the
// button's disabled state change.
export function SelectionToolbar({ selectedCount, onCreateClick }: SelectionToolbarProps) {
  return (
    <div className="selection-toolbar">
      <span className="selection-toolbar__count">
        {selectedCount} {pluralize(selectedCount, "resource")} selected
      </span>
      <button type="button" onClick={onCreateClick} disabled={selectedCount === 0}>
        Create Application
      </button>
    </div>
  );
}
