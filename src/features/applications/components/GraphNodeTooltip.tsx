import type { ReactNode } from "react";
import "./GraphNodeTooltip.css";

interface GraphNodeTooltipProps {
  anchorRect: DOMRect;
  children: ReactNode;
}

// Positioned via getBoundingClientRect + position: fixed rather than as a
// CSS-hover child of the node, so it isn't clipped by the graph container's
// overflow near the canvas edges.
export function GraphNodeTooltip({ anchorRect, children }: GraphNodeTooltipProps) {
  const style = {
    left: anchorRect.left + anchorRect.width / 2,
    top: anchorRect.top,
  };

  return (
    <div className="graph-node-tooltip" style={style} role="tooltip">
      {children}
    </div>
  );
}
