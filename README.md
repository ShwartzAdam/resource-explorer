# Resource Explorer

Browse an org's cloud resources, group a selection into a named Application, and view each
Application as a hub-and-spoke graph. No backend — all state lives in the client.

## Run it

```bash
npm install && npm run dev
```

Open the printed local URL (defaults to `http://localhost:5173`).

```bash
npm run build   # production build (tsc -b && vite build)
npm run lint    # oxlint
```

## What I built

- **Resource table** — name, type, provider, environment, criticality, open issues.
  Every header sorts ascending/descending (criticality by severity, not alphabetically),
  and the table is paginated at 10 rows/page.
- **Search + multi-select filters** — free-text name search plus a provider/environment/
  criticality dropdown each, each supporting multiple values (e.g. AWS *and* GCP at once) via
  a small custom `Select` component rather than the native `<select>` (the browser owns a
  native select's popup position/styling and has no clean multi-value UI, which made it
  render misaligned with the rest of the filter bar). Selected values are comma-separated in
  the URL (`?provider=AWS,GCP`).
- **Multi-select → Create Application** — checkboxes per row, a "select all filtered"
  checkbox in the header, and a persistent selection toolbar (so selecting/deselecting never
  shifts the page layout). "Create Application" opens a modal showing exactly which
  resources are selected, name/description fields, and a disabled submit until a name is
  entered. A resource can belong to more than one Application — no reuse warning.
- **Applications tab** — a master-detail layout: a scrollable sidebar list of Applications
  (persisted in `localStorage`) next to the graph for whichever one's selected, rather than a
  card grid stacked above it — scales to any number of Applications without reflowing the
  page or pushing the graph down. Each row has a delete (X) button, which opens a confirm
  dialog first. The graph itself is a central Application node with straight-line spokes to
  each member resource, hand-rolled with plain SVG + positioned `div`s rather than a graph
  library — the layout is a fixed hub-and-spoke shape, so a general-purpose graph library was
  more machinery than it needed. Hovering or focusing a node shows a tooltip with its full
  details.
- **URL-synced everything** — search, filters, sort, page, active tab, and the selected
  Application all live in the URL query string, so any view is refresh-safe and shareable
  via link. Created Applications live in `localStorage` instead, since that's data worth
  keeping across sessions, not transient view state.

## Project structure

```
src/
├── app/
├── features/
│   ├── resources/
│   └── applications/
├── shared/
└── main.tsx
```

- **`app/`** — `App.tsx`, its two tab panels (`ResourcesPanel`, `ApplicationsPanel`), `Tabs`,
  and the URL-query-state hook. Composition, not owned by either feature.
- **`features/resources/`** — `components/`, `hooks/` (selection, pagination), `utils/`
  (filter, sort, paginate), `data/` (seed resources), `types.ts`.
- **`features/applications/`** — `components/` (list, graph, create/delete modals,
  tooltips), `applicationGraph.ts`, `useApplications.ts`, `types.ts`.
- **`shared/`** — `components/` (Badge, Modal, Select), `hooks/` (`useUrlState`),
  `pluralize.ts` — genuinely used by 2+ features.

`src/features/resources/data/resources.ts` has 20 hand-written resources spanning all
providers/environments/criticality levels, with overlapping owners/tags so filtering and
search have real overlap to exercise, and enough rows for two full pages at page size 10.

## What I'd do next

- [ ] **Tests** — none yet, and it's the biggest gap versus what the code itself promises:
  `applicationGraph`, `filterResources`, `sortResources`, and `paginate` were all
  deliberately written as pure functions specifically to be unit-tested, without needing to
  mount anything. E2E coverage (select → create → graph, filter/sort/page state surviving a
  refresh, delete confirmation) is also missing. Worth doing before submitting if time
  allows.
- [ ] **Accessibility verification** — added what I could as I went (focus trap + focus
  restoration in `Modal`, keyboard support on graph nodes via `tabIndex`/focus events, an
  indeterminate state on the "select all" checkbox, `aria-label`/`aria-sort`/`role` attributes
  throughout), but none of it has been verified with a screen reader or an automated audit
  (axe, Lighthouse). Treat it as best-effort, not confirmed.
- [ ] **Edit Application** — create and delete work; renaming or editing a description
  after creation doesn't exist yet. Spec only asked for create + list, so this is polish.
- [ ] **Derive provider/environment/criticality lists from `resources.ts`** instead of the
  three hardcoded arrays the filters and URL validation currently share — a small, real
  simplification. (A server-fetched list is out of scope — no backend.)
- [ ] **Server-side name search** — `filterResources` runs `Array.filter` over the in-memory
  list on every keystroke, fine at 20 resources but not at real scale. Out of scope for the
  same no-backend reason as above.
- [ ] **Mobile / narrow-viewport pass** — only checked at desktop width so far.
- [ ] **Graph UX — least confident part of this build.** The spec just asked to "visualise
  an Application as a simple graph"; I wasn't sure what best practice looks like beyond
  "central node, spokes to members" (what shipped). Biggest open question: should
  criticality/provider be color-coded on the node itself, like the table badges, so the graph
  is scannable without hovering each one? I'd want to see how AWS Resource Groups or
  Datadog's service map handle this before guessing further.

## Where I used AI

Built with Claude Code end-to-end — scaffolding, every component/hook, and manual browser
verification as each feature landed. Architecture and UX decisions (the URL-vs-localStorage
state split, the feature-folder reorganization, the custom `Select` component, dialog button
ordering) were worked through in conversation and reviewed before landing, not left to
default AI judgment — same for scope calls like rejecting a backend-fetched provider list and
server-side search, since the spec is explicit about no backend. Also used it for a
self-review pass against the codebase's own architecture principles, which caught and fixed
three real bugs: sort not resetting pagination, a missing indeterminate state on "select
all," and a missing focus trap in the modal.
