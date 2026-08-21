import type { Resource } from "../../resources/types";

export function ResourceTooltipContent({ resource }: { resource: Resource }) {
  return (
    <>
      <div className="graph-node-tooltip__title">{resource.name}</div>
      <div className="graph-node-tooltip__row">
        <span>Type</span>
        <span>{resource.type}</span>
      </div>
      <div className="graph-node-tooltip__row">
        <span>Provider</span>
        <span>{resource.provider}</span>
      </div>
      <div className="graph-node-tooltip__row">
        <span>Region</span>
        <span>{resource.region}</span>
      </div>
      <div className="graph-node-tooltip__row">
        <span>Environment</span>
        <span>{resource.environment}</span>
      </div>
      <div className="graph-node-tooltip__row">
        <span>Criticality</span>
        <span>{resource.criticality}</span>
      </div>
      <div className="graph-node-tooltip__row">
        <span>Owner</span>
        <span>{resource.owner}</span>
      </div>
      <div className="graph-node-tooltip__row">
        <span>Open issues</span>
        <span>{resource.openIssues}</span>
      </div>
      {resource.tags.length > 0 && (
        <div className="graph-node-tooltip__tags">
          {resource.tags.map((tag) => (
            <span key={tag} className="graph-node-tooltip__tag">
              {tag}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
