/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from "react";
import { Module, Instructor, Question, FilterState } from "../types";

export function usePortalState() {
  const [loading, setLoading] = useState<boolean>(true);
  const [modules, setModules] = useState<Module[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  // Selection states
  const [selectedModuleId, setSelectedModuleId] = useState<number>(1);
  const [selectedTrainingId, setSelectedTrainingId] = useState<string>("t1-1");
  const [selectedInstructorId, setSelectedInstructorId] = useState<string>("inst-1");

  // Video & Slide settings
  const [layoutMode, setLayoutMode] = useState<"side-by-side" | "video" | "slides">("side-by-side");
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);

  // Question Board states
  const [studentName, setStudentName] = useState<string>("");
  const [newQuestionText, setNewQuestionText] = useState<string>("");
  const [submittingQuestion, setSubmittingQuestion] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string>("");

  // Quiz State (Quick Practice check)
  const [quizAnswerSelected, setQuizAnswerSelected] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState<boolean | null>(null);

  // Initialize
  const refreshState = async () => {
    try {
      const res = await fetch("/api/state");
      const json = await res.json();
      setModules(json.modules || []);
      setInstructors(json.instructors || []);
      setQuestions(json.questions || []);
      setCompletedIds(json.completedTrainingIds || []);
    } catch (err) {
      console.error("Failed to load portal configuration:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshState();
  }, []);

  // Sync selected training when module changes
  const handleModuleChange = (moduleId: number) => {
    setSelectedModuleId(moduleId);
    const foundMod = modules.find((m) => m.id === moduleId);
    if (foundMod && foundMod.trainings.length > 0) {
      setSelectedTrainingId(foundMod.trainings[0].id);
    }
    setCurrentSlideIndex(0);
    setQuizAnswerSelected(null);
    setQuizScore(null);
  };

  const handleTrainingChange = (trainingId: string) => {
    setSelectedTrainingId(trainingId);
    setCurrentSlideIndex(0);
    setQuizAnswerSelected(null);
    setQuizScore(null);
  };

  const currentModule = useMemo(() => {
    return modules.find((m) => m.id === selectedModuleId) || null;
  }, [modules, selectedModuleId]);

  const currentTraining = useMemo(() => {
    if (!currentModule) return null;
    return currentModule.trainings.find((t) => t.id === selectedTrainingId) || currentModule.trainings[0] || null;
  }, [currentModule, selectedTrainingId]);

  const currentInstructor = useMemo(() => {
    if (!currentTraining) return null;
    return instructors.find((i) => i.id === currentTraining.instructorId) || instructors[0] || null;
  }, [currentTraining, instructors]);

  // Toggle completion progress
  const toggleTrainingProgress = async (trainingId: string) => {
    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trainingId }),
      });
      const data = await response.json();
      if (data.success) {
        setCompletedIds(data.completedTrainingIds);
      }
    } catch (err) {
      console.error("Progress save error:", err);
    }
  };

  // Submit question to professional AI Mentor
  const submitQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) {
      setErrorText("Please enter a question.");
      return;
    }
    setSubmittingQuestion(true);
    setErrorText("");
    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instructorId: selectedInstructorId,
          questionText: newQuestionText,
          userName: studentName.trim() || undefined,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setQuestions(data.questions);
        setNewQuestionText("");
        setStudentName("");
      } else {
        setErrorText(data.error || "Failed to submit.");
      }
    } catch (err) {
      setErrorText("Server request failure. Please try again.");
    } finally {
      setSubmittingQuestion(false);
    }
  };

  // Reset demo databases
  const resetDatabase = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/reset", { method: "POST" });
      const json = await res.json();
      if (json.success) {
        setCompletedIds(json.completedTrainingIds);
        setQuestions(json.questions);
        setSelectedModuleId(1);
        setSelectedTrainingId("t1-1");
        setCurrentSlideIndex(0);
        setQuizAnswerSelected(null);
        setQuizScore(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Slide navigation
  const nextSlide = () => {
    if (!currentTraining) return;
    setCurrentSlideIndex((prev) => Math.min(prev + 1, currentTraining.slides.length - 1));
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
  };

  // Percent calculation
  const totalTrainingCount = useMemo(() => {
    return modules.reduce((acc, m) => acc + m.trainings.length, 0);
  }, [modules]);

  const courseProgressPercentage = useMemo(() => {
    if (totalTrainingCount === 0) return 0;
    return Math.round((completedIds.length / totalTrainingCount) * 100);
  }, [completedIds, totalTrainingCount]);

  return {
    loading,
    modules,
    instructors,
    questions,
    completedIds,
    selectedModuleId,
    selectedTrainingId,
    selectedInstructorId,
    layoutMode,
    currentSlideIndex,
    studentName,
    newQuestionText,
    submittingQuestion,
    errorText,
    quizAnswerSelected,
    quizScore,
    currentModule,
    currentTraining,
    currentInstructor,
    courseProgressPercentage,
    setStudentName,
    setNewQuestionText,
    setSelectedInstructorId,
    setLayoutMode,
    setCurrentSlideIndex,
    setQuizAnswerSelected,
    setQuizScore,
    handleModuleChange,
    handleTrainingChange,
    toggleTrainingProgress,
    submitQuestion,
    resetDatabase,
    nextSlide,
    prevSlide,
  };
}
