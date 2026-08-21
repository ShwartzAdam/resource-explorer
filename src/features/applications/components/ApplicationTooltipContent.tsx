import type { Application } from "../types";

export function ApplicationTooltipContent({ application }: { application: Application }) {
  return (
    <>
      <div className="graph-node-tooltip__title">{application.name}</div>
      {application.description && (
        <div className="graph-node-tooltip__description">{application.description}</div>
      )}
      <div className="graph-node-tooltip__row">
        <span>Resources</span>
        <span>{application.resourceIds.length}</span>
      </div>
    </>
  );
}
