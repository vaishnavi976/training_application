/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory DB loaded from mock-data.json
const dataPath = path.join(process.cwd(), "src", "mock-data.json");
let mockDb = JSON.parse(fs.readFileSync(dataPath, "utf8"));
let completedIds: string[] = ["t1-1"]; // Start with first complete for visual demonstration

// Initialize Google GenAI client lazily if key exists
function getAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// 1. API Endpoints
app.get("/api/state", (req: Request, res: Response) => {
  res.json({
    modules: mockDb.modules,
    instructors: mockDb.instructors,
    questions: mockDb.questions,
    completedTrainingIds: completedIds,
  });
});

app.post("/api/questions", async (req: Request, res: Response) => {
  try {
    const { instructorId, questionText, userName } = req.body;
    if (!instructorId || !questionText) {
      res.status(400).json({ error: "Missing instructorId or questionText" });
      return;
    }

    const instructor = mockDb.instructors.find((i: any) => i.id === instructorId);
    const mentorName = instructor ? instructor.name : "AI Mentor";
    const mentorRole = instructor ? instructor.role : "Specialist";

    const newQuestion: any = {
      id: `q-${Date.now()}`,
      userName: userName || "Anonymous Student",
      instructorId,
      questionText,
      timestamp: new Date().toISOString(),
    };

    // Generate response using Gemini if available, otherwise use a smart fallback
    const ai = getAIClient();
    if (ai) {
      try {
        const prompt = `You are ${mentorName}, a ${mentorRole} in our "AI Mentorship Program and Training Portal".
A student named ${newQuestion.userName} asks: "${questionText}"
Provide a high-quality, encouraging, professional mentor answer that is directly focused on NLP, LLMs, RAG, design, or safety, matching your persona.
Keep your answer relatively concise (2-4 paragraphs max). Do not use markdown titles, just paragraphs and bullet points.`;

        const responseMsg = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });

        newQuestion.answerText = responseMsg.text || "I will look into this and provide a more comprehensive answer soon!";
      } catch (gemError) {
        console.error("Gemini API error:", gemError);
        newQuestion.answerText = `Thank you for your question. As ${mentorName}, I highly recommend reviewing the slides in Module 1-5 regarding your issue. We will discuss this in our next live mentor group!`;
      }
    } else {
      newQuestion.answerText = `Thanks for asking! As ${mentorName}, I highly recommend researching the related training modules. Remember to review our slides for code diagrams, and practice applying them directly within your dev environment!`;
    }

    mockDb.questions.unshift(newQuestion);
    res.json({ success: true, questions: mockDb.questions });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/progress", (req: Request, res: Response) => {
  const { trainingId } = req.body;
  if (!trainingId) {
    res.status(400).json({ error: "Missing trainingId" });
    return;
  }

  const index = completedIds.indexOf(trainingId);
  if (index > -1) {
    completedIds.splice(index, 1); // toggle clean exit
  } else {
    completedIds.push(trainingId);
  }

  res.json({ success: true, completedTrainingIds: completedIds });
});

// Reset endpoint for clean state demonstration
app.post("/api/reset", (req: Request, res: Response) => {
  mockDb = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  completedIds = ["t1-1"];
  res.json({ success: true, completedTrainingIds: completedIds, questions: mockDb.questions });
});

// 2. Vite Integration for Frontend Assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server representing "AI Mentorship Program and Training Portal" online at http://localhost:${PORT}`);
  });
}

startServer();
