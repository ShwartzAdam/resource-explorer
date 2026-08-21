import { useMemo, useState, type FocusEvent, type MouseEvent } from "react";
import "./ApplicationGraph.css";
import { ApplicationTooltipContent } from "./ApplicationTooltipContent";
import { GraphNodeTooltip } from "./GraphNodeTooltip";
import { ResourceTooltipContent } from "./ResourceTooltipContent";
import { CANVAS_HEIGHT, CANVAS_WIDTH, HUB_NODE_ID, computeApplicationGraph } from "../applicationGraph";
import type { Application } from "../types";
import type { Resource } from "../../resources/types";

interface ApplicationGraphProps {
  application: Application;
  resources: Resource[];
}

function toPercent(value: number, extent: number): string {
  return `${(value / extent) * 100}%`;
}

export function ApplicationGraph({ application, resources }: ApplicationGraphProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  const layout = useMemo(
    () => computeApplicationGraph(application, resources),
    [application, resources],
  );

  const hub = layout.nodes.find((node) => node.variant === HUB_NODE_ID);

  const hoveredResource = useMemo(
    () => (hoveredId && hoveredId !== HUB_NODE_ID ? resources.find((r) => r.id === hoveredId) ?? null : null),
    [hoveredId, resources],
  );

  function handleEnter(id: string, event: MouseEvent<HTMLDivElement> | FocusEvent<HTMLDivElement>) {
    setHoveredId(id);
    setAnchorRect(event.currentTarget.getBoundingClientRect());
  }

  function handleLeave() {
    setHoveredId(null);
    setAnchorRect(null);
  }

  return (
    <div className="application-graph">
      <svg
        className="application-graph__canvas"
        viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`${application.name} and its member resources`}
      >
        {hub &&
          layout.edges.map((edge) => {
            const target = layout.nodes.find((node) => node.id === edge.target);
            if (!target) return null;
            return (
              <line
                key={edge.id}
                className="application-graph__edge"
                x1={hub.x}
                y1={hub.y}
                x2={target.x}
                y2={target.y}
              />
            );
          })}
      </svg>

      {layout.nodes.map((node) => (
        <div
          key={node.id}
          className={`application-graph__node application-graph__node--${node.variant}`}
          style={{ left: toPercent(node.x, CANVAS_WIDTH), top: toPercent(node.y, CANVAS_HEIGHT) }}
          tabIndex={0}
          onMouseEnter={(event) => handleEnter(node.id, event)}
          onMouseLeave={handleLeave}
          onFocus={(event) => handleEnter(node.id, event)}
          onBlur={handleLeave}
        >
          {node.label}
        </div>
      ))}

      {hoveredId === HUB_NODE_ID && anchorRect && (
        <GraphNodeTooltip anchorRect={anchorRect}>
          <ApplicationTooltipContent application={application} />
        </GraphNodeTooltip>
      )}

      {hoveredResource && anchorRect && (
        <GraphNodeTooltip anchorRect={anchorRect}>
          <ResourceTooltipContent resource={hoveredResource} />
        </GraphNodeTooltip>
      )}
    </div>
  );
}
