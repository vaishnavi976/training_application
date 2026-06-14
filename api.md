# API Specifications

This document lists all REST API backend endpoints supported by the **AI Mentorship Program and Training Portal** server (`/server.ts`).

---

## 1. Get Portal State
Retrieves the complete curriculum modules (1 to 5), listed lessons/trainings, instructors, active student questions, and completion statistics.

* **Endpoint:** `GET /api/state`
* **Response Status:** `200 OK`
* **Response Payload (JSON):**
```json
{
  "modules": [ ... ],
  "instructors": [ ... ],
  "questions": [ ... ],
  "completedTrainingIds": [ "t1-1" ]
}
```

---

## 2. Post Mentorship Question
Submits a student's technical question, logs it under a selected instructor profile, and relies on server-side Gemini 2.5 Flash to generate a contextual, expert-mentor response on-the-fly.

* **Endpoint:** `POST /api/questions`
* **Request Payload (JSON):**
```json
{
  "instructorId": "inst-1",
  "userName": "Riley Cooper",
  "questionText": "How can I set the perfect attention weight multipliers?"
}
```
* **Response Status:** `200 OK`
* **Response Payload (JSON):**
```json
{
  "success": true,
  "questions": [
    {
      "id": "q-12847582",
      "userName": "Riley Cooper",
      "instructorId": "inst-1",
      "questionText": "How can I set the perfect attention weight multipliers?",
      "timestamp": "2026-06-14T10:20:00.000Z",
      "answerText": "As your NLP principal architect, remember attention is defined by vector similarity queries..."
    },
    ...
  ]
}
```

---

## 3. Toggle Lesson Progress
Toggles the learning state (completed vs. incomplete) for any syllabus training ID.

* **Endpoint:** `POST /api/progress`
* **Request Payload (JSON):**
```json
{
  "trainingId": "t1-1"
}
```
* **Response Status:** `200 OK`
* **Response Payload (JSON):**
```json
{
  "success": true,
  "completedTrainingIds": [ "t1-1", "t1-2" ]
}
```

---

## 4. Reset Workspace Database
Resets the temporary in-memory databases back to their initial seed state for smooth presentation testing.

* **Endpoint:** `POST /api/reset`
* **Request Payload:** None
* **Response Status:** `200 OK`
* **Response Payload (JSON):**
```json
{
  "success": true,
  "completedTrainingIds": [ "t1-1" ],
  "questions": [ ... ]
}
```
