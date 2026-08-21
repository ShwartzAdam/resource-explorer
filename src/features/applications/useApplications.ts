import { useCallback, useEffect, useState } from "react";
import type { Application } from "./types";

const STORAGE_KEY = "resource-explorer.applications";

function isApplication(value: unknown): value is Application {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    (candidate.description === undefined || typeof candidate.description === "string") &&
    Array.isArray(candidate.resourceIds) &&
    candidate.resourceIds.every((id) => typeof id === "string")
  );
}

function loadApplications(): Application[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isApplication) : [];
  } catch {
    return [];
  }
}

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>(loadApplications);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }, [applications]);

  const createApplication = useCallback(
    (name: string, description: string, resourceIds: string[]) => {
      const application: Application = {
        id: `app-${crypto.randomUUID()}`,
        name,
        description: description.trim() || undefined,
        resourceIds,
      };
      setApplications((prev) => [...prev, application]);
      return application;
    },
    [],
  );

  const deleteApplication = useCallback((id: string) => {
    setApplications((prev) => prev.filter((application) => application.id !== id));
  }, []);

  return { applications, createApplication, deleteApplication };
}
