import { Badge } from "../../../shared/components/Badge";
import type { Resource } from "../types";

interface ResourceTableRowProps {
  resource: Resource;
  selected: boolean;
  onToggle: (id: string) => void;
}

export function ResourceTableRow({ resource, selected, onToggle }: ResourceTableRowProps) {
  return (
    <tr className="resource-table__row">
      <td className="resource-table__checkbox-cell">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(resource.id)}
          aria-label={`Select ${resource.name}`}
        />
      </td>
      <td className="resource-table__name-cell">
        <div className="resource-table__name">{resource.name}</div>
        <div className="resource-table__meta">
          {resource.region} · {resource.owner}
        </div>
      </td>
      <td>{resource.type}</td>
      <td>
        <Badge tone={{ kind: "provider", value: resource.provider }}>{resource.provider}</Badge>
      </td>
      <td>{resource.environment}</td>
      <td>
        <Badge tone={{ kind: "criticality", value: resource.criticality }}>{resource.criticality}</Badge>
      </td>
      <td>{resource.openIssues}</td>
    </tr>
  );
}
