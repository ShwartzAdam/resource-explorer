import { useMemo, useState } from "react";
import "./App.css";
import { Tabs } from "./Tabs";
import { useResourceQueryState } from "./useResourceQueryState";
import { ApplicationsPanel } from "./ApplicationsPanel";
import { ResourcesPanel } from "./ResourcesPanel";
import { CreateApplicationModal } from "../features/applications/components/CreateApplicationModal";
import { useApplications } from "../features/applications/useApplications";
import { resources } from "../features/resources/data/resources";
import { useResourceSelection } from "../features/resources/hooks/useResourceSelection";

function App() {
  const { filters, tab, sort, page, activeApplication } = useResourceQueryState();
  const { applications, createApplication, deleteApplication } = useApplications();
  const { selectedIds, toggle, toggleAll, clear } = useResourceSelection();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const selectedResources = useMemo(
    () => resources.filter((resource) => selectedIds.has(resource.id)),
    [selectedIds],
  );

  function handleFiltersChange(key: keyof typeof filters.value, value: string | string[]) {
    filters.set(key, value);
    clear();
  }

  function handleFiltersClear() {
    filters.clear();
    clear();
  }

  function handleCreateApplication(name: string, description: string) {
    const application = createApplication(name, description, Array.from(selectedIds));
    clear();
    activeApplication.set(application.id);
    setIsCreateModalOpen(false);
  }

  function handleDeleteApplication(id: string) {
    deleteApplication(id);
    if (id === activeApplication.value) {
      activeApplication.set("");
    }
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Resource Explorer</h1>
        <p>Browse cloud resources, group them into Applications, and view how each Application is composed.</p>
      </header>

      <Tabs active={tab.value} onChange={tab.set} />

      {tab.value === "resources" && (
        <ResourcesPanel
          resources={resources}
          filters={filters.value}
          onFiltersChange={handleFiltersChange}
          onFiltersClear={handleFiltersClear}
          sort={sort.value}
          onSort={sort.set}
          page={page.value}
          onPageChange={page.set}
          selectedIds={selectedIds}
          onToggle={toggle}
          onToggleAll={toggleAll}
          onCreateClick={() => setIsCreateModalOpen(true)}
        />
      )}

      {tab.value === "applications" && (
        <ApplicationsPanel
          applications={applications}
          selectedApplicationId={activeApplication.value}
          onSelect={activeApplication.set}
          onDelete={handleDeleteApplication}
          onBrowseResources={() => tab.set("resources")}
          resources={resources}
        />
      )}

      {isCreateModalOpen && (
        <CreateApplicationModal
          selectedResources={selectedResources}
          onClose={() => setIsCreateModalOpen(false)}
          onCreate={handleCreateApplication}
        />
      )}
    </div>
  );
}

export default App;
