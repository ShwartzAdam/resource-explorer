import type { Application } from "./types";
import type { Resource } from "../resources/types";

export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  variant: "application" | `criticality-${Resource["criticality"]}`;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
}

export interface ApplicationGraphLayout {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export const HUB_NODE_ID = "application" as const;

export const CANVAS_WIDTH = 760;
export const CANVAS_HEIGHT = 380;
const CENTER = { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 };
const RADIUS = 150;

// Pure layout math, no rendering: an Application node at the center with its
// member resources placed evenly around it. Coordinates are node *centers* —
// the renderer centers each node on its point, so this module owns no
// assumptions about node size. Kept separate from ApplicationGraph so the
// geometry is testable without mounting anything.
export function computeApplicationGraph(application: Application, resources: Resource[]): ApplicationGraphLayout {
  const resourcesById = new Map(resources.map((resource) => [resource.id, resource]));
  const members = application.resourceIds
    .map((id) => resourcesById.get(id))
    .filter((resource): resource is Resource => resource !== undefined);

  const hub: GraphNode = {
    id: HUB_NODE_ID,
    label: application.name,
    x: CENTER.x,
    y: CENTER.y,
    variant: HUB_NODE_ID,
  };

  const spokes: GraphNode[] = members.map((resource, index) => {
    const angle = (2 * Math.PI * index) / Math.max(members.length, 1);
    return {
      id: resource.id,
      label: `${resource.name}\n${resource.type}`,
      x: CENTER.x + RADIUS * Math.cos(angle),
      y: CENTER.y + RADIUS * Math.sin(angle),
      variant: `criticality-${resource.criticality}`,
    };
  });

  const edges: GraphEdge[] = members.map((resource) => ({
    id: `${HUB_NODE_ID}-${resource.id}`,
    source: HUB_NODE_ID,
    target: resource.id,
  }));

  return { nodes: [hub, ...spokes], edges };
}
