# Codebase File Specifications (`filespec.md`)

This document lists every file in the **AI Mentorship Program and Training Portal** workspace along with its explicit purpose and system layer.

---

## Workspace Root
* **`/server.ts`**: Express backend entry-point (.ts - logic-only). Hosts REST API endpoints, loads mock database configurations, secures Gemini API SDK connections, and integrates Vite middleware.
* **`/package.json`**: Package manifest stating dependencies, compiler targets, and bundle scripts.
* **`/index.html`**: Root markup entry point. Hosts our custom responsive styled container.
* **`/vite.config.ts`**: Vite bundle configurations setting HMR parameters.
* **`/tsconfig.json`**: Compiler configuration specifications.
* **`/metadata.json`**: Platform capabilities declarations.

---

## References & Documentation
* **`/api.md`**: REST API endpoints mapping, payload definitions, and responses.
* **`/filespec.md`**: Listing of every file and its purpose inside the workspace.
* **`/filespec.json`**: Automated database of files and structural targets.
* **`/functionspec.md`**: Explains every supporting function, utility, and component state callback.

---

## Project Source (`/src`)
* **`/src/main.tsx`**: React compiler bootstrapping entry point.
* **`/src/App.tsx`**: Display shell (.tsx - display-only) constructing the bento structural dashboard grid.
* **`/src/index.css`**: CSS stylesheet configuring typography fonts and loading Tailwind CSS.
* **`/src/types.ts`**: Core TypeScript models and object maps (.ts - logic-only).
* **`/src/mock-data.json`**: Seed structures describing courses, slide pages, metrics, and profiles.

---

## Custom Hooks (`/src/hooks`)
* **`/src/hooks/usePortalState.ts`**: Logic engine (.ts - logic-only). Custom hook that manages all component variables, slide paginations, course selections, API fetches, and form handlers.

---

## Presentational Core Components (`/src/components`)
All component sheets focus on layout formatting (.tsx - display-only), consuming variables and firing actions passed from hook layers:
* **`/src/components/PortalHeader.tsx`**: Renders brand logos, status trackers, and reset handles.
* **`/src/components/PortalStats.tsx`**: Compiles metrics, lesson completions, and animated progress bars.
* **`/src/components/PortalFilters.tsx`**: Standard module selector dropdown and training menu.
* **`/src/components/TrainingViewer.tsx`**: Arranges multi-view switches (side-by-side or solo frames) for streams.
* **`/src/components/SlidesViewer.tsx`**: Houses slides title sheets, slide dots, and monospaced syntax charts.
* **`/src/components/InstructorCard.tsx`**: Formats assigned advisor bios, credentials, and specialties.
* **`/src/components/QuizSection.tsx`**: Renders educational multiple-choice checkups.
* **`/src/components/MentorshipDiscussion.tsx`**: Generates chat inputs, mentor targets, and discussion bubbles.
