import type { ReactNode } from "react";
import type { Criticality, Provider } from "../../features/resources/types";
import "./Badge.css";

type BadgeTone = { kind: "provider"; value: Provider } | { kind: "criticality"; value: Criticality };

export function Badge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return <span className={`badge badge--${tone.kind}-${tone.value.toLowerCase()}`}>{children}</span>;
}
