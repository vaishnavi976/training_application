# Codebase Function Specifications (`functionspec.md`)

This document details every major function, custom hook handler, API callback, and presentational render utility used across the enterprise platform.

---

## 1. Backend Server Operations (`/server.ts`)

### `getAIClient()`
* **Purpose:** Safely and lazily initializes the `@google/genai` TypeScript SDK using `process.env.GEMINI_API_KEY`.
* **Output:** Returns a `GoogleGenAI` instance if a valid secret exists, otherwise returns `null`.

### `GET /api/state`
* **Purpose:** Reads current in-memory database parameters and serves them in a compiled state.
* **Returns:** Active syllabus modules, instructors, question boards, and user completion flags.

### `POST /api/questions`
* **Purpose:** Accepts a student question, locks it to a specific instructor ID, and uses the Gemini client to generate a rich, personalized response matching the selected mentor's persona.
* **Inputs:** `{ instructorId, userName, questionText }`

### `POST /api/progress`
* **Purpose:** Inverts the complete/incomplete state of a training ID.
* **Inputs:** `{ trainingId }`

### `POST /api/reset`
* **Purpose:** Reloads the in-memory database from the raw mock-data JSON file, clearing any temporary state or user edits.

---

## 2. Stateful Logic Engine (`/src/hooks/usePortalState.ts`)

### `usePortalState()`
* **Purpose:** Core custom hook encapsulating all portal states, layout configs, and back-end integration hooks.
* **Returns:** State variables and callback functions to bind with presentational components.

### `refreshState()`
* **Purpose:** Directs an asynchronous query to fetch the newest status parameters from `/api/state` and updates stateful arrays.

### `handleModuleChange(moduleId)`
* **Purpose:** Updates current module focus, selects the first lesson in the module, resets the active slide index to 0, and clears quick quiz results.

### `handleTrainingChange(trainingId)`
* **Purpose:** Switches active streaming training video parameters, resets the slide index, and clears checkpoint quizzes.

### `toggleTrainingProgress(trainingId)`
* **Purpose:** Dispatches an asynchronous request to `/api/progress` to toggle lesson completion, updating overall progress.

### `submitQuestion(e)`
* **Purpose:** Validator check-up and form posting function representing mentorship questions. Dispatches inputs to `/api/questions` and syncs response boards.

### `resetDatabase()`
* **Purpose:** Dispatches `/api/reset` to refresh all values and returns the workspace to original configurations.

### `nextSlide() / prevSlide()`
* **Purpose:** Controls incremental updates for presentation deck sliding indicators.

### `courseProgressPercentage (Memo)`
* **Purpose:** Divides lessons marked "Completed" by total lesson count, returning the formatted integer percentage.

---

## 3. Presentational Elements (`/src/components`)
These render functions take parameters, binding events to parent hooks:

* **`PortalHeader(props)`**: Visual structure for title, logo, progress banner, and workspace reset trigger.
* **`PortalStats(props)`**: Combines completion metrics, status labels, and progressive bar animations.
* **`PortalFilters(props)`**: Combines standard select inputs for modules and grid grids of active training lessons.
* **`TrainingViewer(props)`**: Arranges dual frame windows (video on left, presentation slide on right) or solo modules based on layout mode.
* **`SlidesViewer(props)`**: Formats bullet points, shows sample snippets or designs in JetBrains Mono, and sets slide dot indicators.
* **`InstructorCard(props)`**: Simple profile displaying credentials, ratings, and specialties tags.
* **`QuizSection(props)`**: Comprehension multiples test comparing answers and showing explanations upon submission.
* **`MentorshipDiscussion(props)`**: Dialogue workspace presenting chat streams, mentor filters, and submission inputs.
